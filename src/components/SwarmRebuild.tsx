import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';

type SwarmKind = 'box' | 'type' | 'rule' | 'media';

interface AgentConfig {
  id: string;
  name: string;
  color: string;
  homeX: number; // viewport ratio 0..1 (or slightly outside)
  homeY: number;
}

interface ActiveTask {
  el: HTMLElement;
  kind: SwarmKind;
  startTime: number;
  duration: number;
  originalText?: string;
}

interface AgentRuntime {
  config: AgentConfig;
  x: number;
  y: number;
  opacity: number;
  mode: 'pointer' | 'crosshair' | 'text';
  state: 'idle' | 'transit' | 'working' | 'exiting';
  fromX: number;
  fromY: number;
  transitStart: number;
  transitDuration: number;
  exitStart: number;
  task: ActiveTask | null;
}

interface CursorRenderState {
  id: string;
  name: string;
  color: string;
  x: number;
  y: number;
  opacity: number;
  mode: 'pointer' | 'crosshair' | 'text';
  activeRect?: {
    left: number;
    top: number;
    width: number;
    height: number;
    kind: SwarmKind;
  };
}

const AGENTS: AgentConfig[] = [
  { id: 'grid', name: 'Grid', color: '#157A4F', homeX: 0.14, homeY: -0.08 },
  { id: 'type', name: 'Type', color: '#2563EB', homeX: -0.06, homeY: 0.28 },
  { id: 'media', name: 'Media', color: '#D97706', homeX: 1.06, homeY: 0.24 },
  { id: 'layout', name: 'Layout', color: '#C83E2B', homeX: 0.38, homeY: 1.08 },
  { id: 'qa', name: 'QA', color: '#7C3AED', homeX: 0.84, homeY: 1.08 },
];

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

function easeInOutQuart(t: number): number {
  return t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function getKind(el: HTMLElement): SwarmKind {
  const raw = el.dataset.swarm;
  if (raw === 'type' || raw === 'rule' || raw === 'media') return raw;
  return 'box';
}

function preferredAgentIndex(el: HTMLElement, kind: SwarmKind): number {
  const hint = el.dataset.swarmAgent;
  if (hint === 'grid') return 0;
  if (hint === 'type') return 1;
  if (hint === 'media') return 2;
  if (hint === 'layout') return 3;
  if (hint === 'qa') return 4;
  if (kind === 'rule') return 0;
  if (kind === 'type') return 1;
  if (kind === 'media') return 2;
  return 3;
}

export function SwarmRebuild() {
  const location = useLocation();
  const [cursors, setCursors] = useState<CursorRenderState[]>([]);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    // Respect prefers-reduced-motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const originalTextMap = new Map<HTMLElement, string>();
    const builtElements = new WeakSet<HTMLElement>();
    const queuedElements = new WeakSet<HTMLElement>();
    const pendingQueue: HTMLElement[] = [];

    const vw = () => window.innerWidth;
    const vh = () => window.innerHeight;

    const agents: AgentRuntime[] = AGENTS.map((config) => ({
      config,
      x: config.homeX * vw(),
      y: config.homeY * vh(),
      opacity: 0,
      mode: 'pointer',
      state: 'idle',
      fromX: config.homeX * vw(),
      fromY: config.homeY * vh(),
      transitStart: 0,
      transitDuration: 180,
      exitStart: 0,
      task: null,
    }));

    const prepareElement = (el: HTMLElement) => {
      if (builtElements.has(el) || queuedElements.has(el)) return;
      const kind = getKind(el);
      el.style.transition = 'none';
      if (kind === 'type' && el.children.length === 0) {
        if (!originalTextMap.has(el)) {
          originalTextMap.set(el, el.textContent ?? '');
        }
        el.textContent = '';
        el.style.opacity = '1';
      } else {
        el.style.opacity = '0';
      }
    };

    const finalizeElement = (el: HTMLElement) => {
      builtElements.add(el);
      el.style.opacity = '1';
      el.style.clipPath = '';
      el.style.transform = '';
      el.style.transition = '';
      const orig = originalTextMap.get(el);
      if (orig !== undefined) {
        el.textContent = orig;
      }
    };

    const restoreAll = () => {
      document.querySelectorAll<HTMLElement>('[data-swarm]').forEach((el) => {
        el.style.opacity = '';
        el.style.clipPath = '';
        el.style.transform = '';
        el.style.transition = '';
      });
      originalTextMap.forEach((text, el) => {
        el.textContent = text;
      });
    };

    // Hide all [data-swarm] elements initially (layout stays 100% intact)
    const allNodes = Array.from(document.querySelectorAll<HTMLElement>('[data-swarm]'));
    allNodes.forEach(prepareElement);

    const assignTasks = (now: number) => {
      if (pendingQueue.length === 0) return;

      // Sort pending queue by visual top position (and explicit order for initial hero)
      pendingQueue.sort((a, b) => {
        const ra = a.getBoundingClientRect().top;
        const rb = b.getBoundingClientRect().top;
        if (Math.abs(ra - rb) > 24) return ra - rb;
        return Number(a.dataset.swarmOrder ?? 50) - Number(b.dataset.swarmOrder ?? 50);
      });

      // Dispatch to available (idle or exiting) agents
      let madeAssignment = true;
      while (madeAssignment && pendingQueue.length > 0) {
        madeAssignment = false;
        const availableIndices = agents
          .map((a, idx) => ({ a, idx }))
          .filter(({ a }) => a.state === 'idle' || a.state === 'exiting')
          .map(({ idx }) => idx);

        if (availableIndices.length === 0) break;

        const nextEl = pendingQueue.shift()!;
        if (builtElements.has(nextEl)) {
          madeAssignment = true;
          continue;
        }

        const kind = getKind(nextEl);
        const pref = preferredAgentIndex(nextEl, kind);
        const chosenIdx = availableIndices.includes(pref)
          ? pref
          : availableIndices[0];

        const agent = agents[chosenIdx];
        const rect = nextEl.getBoundingClientRect();

        // If element is far offscreen (user scrolled past rapidly), snap it immediately
        if (rect.bottom < -120 || rect.top > vh() + 360) {
          finalizeElement(nextEl);
          madeAssignment = true;
          continue;
        }

        if (agent.state === 'idle') {
          agent.x = agent.config.homeX * vw();
          agent.y = agent.config.homeY * vh();
        }

        const duration =
          kind === 'type' ? 880 : kind === 'media' ? 860 : kind === 'rule' ? 640 : 720;

        agent.fromX = agent.x;
        agent.fromY = agent.y;
        agent.transitStart = now;
        agent.transitDuration = 320;
        agent.state = 'transit';
        agent.mode = 'pointer';
        agent.task = {
          el: nextEl,
          kind,
          startTime: now + 320,
          duration,
          originalText: originalTextMap.get(nextEl),
        };

        madeAssignment = true;
      }
    };

    const ensureLoopRunning = () => {
      if (rafRef.current !== null) return;

      const tick = (now: number) => {
        assignTasks(now);

        let anyActive = false;
        const renderList: CursorRenderState[] = [];

        for (const agent of agents) {
          if (agent.state === 'idle') continue;

          if (agent.state === 'transit' && agent.task) {
            anyActive = true;
            const rect = agent.task.el.getBoundingClientRect();
            const rawP = (now - agent.transitStart) / agent.transitDuration;
            const p = easeOutCubic(Math.min(1, Math.max(0, rawP)));

            agent.x = lerp(agent.fromX, rect.left, p);
            agent.y = lerp(agent.fromY, rect.top, p);
            agent.opacity = Math.min(1, agent.opacity + 0.25);
            agent.mode = 'pointer';

            if (rawP >= 1) {
              agent.state = 'working';
              agent.task.startTime = now;
            }

            renderList.push({
              id: agent.config.id,
              name: agent.config.name,
              color: agent.config.color,
              x: agent.x,
              y: agent.y,
              opacity: agent.opacity,
              mode: agent.mode,
            });
          } else if (agent.state === 'working' && agent.task) {
            anyActive = true;
            const task = agent.task;
            const rect = task.el.getBoundingClientRect();
            const rawP = (now - task.startTime) / task.duration;
            const p = easeOutCubic(Math.min(1, Math.max(0, rawP)));

            let activeRect: CursorRenderState['activeRect'];

            if (task.kind === 'rule') {
              agent.mode = 'crosshair';
              agent.x = lerp(rect.left, rect.right, p);
              agent.y = rect.top + rect.height / 2;
              task.el.style.opacity = '1';
              task.el.style.clipPath = `inset(0 ${Math.round((1 - p) * 100)}% 0 0)`;
              activeRect = {
                left: rect.left,
                top: rect.top,
                width: rect.width * p,
                height: Math.max(2, rect.height),
                kind: 'rule',
              };
            } else if (task.kind === 'type') {
              agent.mode = 'text';
              if (task.originalText !== undefined) {
                const count = Math.ceil(task.originalText.length * p);
                task.el.textContent = task.originalText.slice(0, count);
              } else {
                task.el.style.opacity = '1';
                task.el.style.clipPath = `inset(0 ${Math.round((1 - p) * 100)}% 0 0)`;
              }
              agent.x = lerp(rect.left + 8, rect.right - 8, p);
              agent.y = rect.top + Math.min(rect.height * 0.55, 34);
              activeRect = {
                left: rect.left,
                top: rect.top,
                width: rect.width,
                height: rect.height,
                kind: 'type',
              };
            } else {
              // 'box' or 'media'
              agent.mode = 'crosshair';
              const drawP = easeOutCubic(Math.min(1, rawP / 0.78));
              const curW = rect.width * drawP;
              const curH = rect.height * drawP;
              agent.x = rect.left + curW;
              agent.y = rect.top + curH;

              activeRect = {
                left: rect.left,
                top: rect.top,
                width: curW,
                height: curH,
                kind: task.kind,
              };

              if (rawP >= 0.7) {
                const revealP = Math.min(1, (rawP - 0.7) / 0.3);
                task.el.style.opacity = String(revealP);
                task.el.style.transform = `scale(${lerp(0.985, 1, easeOutCubic(revealP))})`;
              }
            }

            agent.opacity = 1;

            if (rawP >= 1) {
              finalizeElement(task.el);
              agent.task = null;
              agent.fromX = agent.x;
              agent.fromY = agent.y;
              agent.exitStart = now;
              agent.state = 'exiting';
              agent.mode = 'pointer';
            }

            renderList.push({
              id: agent.config.id,
              name: agent.config.name,
              color: agent.config.color,
              x: agent.x,
              y: agent.y,
              opacity: agent.opacity,
              mode: agent.mode,
              activeRect,
            });
          } else if (agent.state === 'exiting') {
            anyActive = true;
            const rawP = (now - agent.exitStart) / 560;
            const p = easeInOutQuart(Math.min(1, Math.max(0, rawP)));
            agent.x = lerp(agent.fromX, agent.config.homeX * vw(), p);
            agent.y = lerp(agent.fromY, agent.config.homeY * vh(), p);
            agent.opacity = 1 - p;
            agent.mode = 'pointer';

            if (rawP >= 1) {
              agent.state = 'idle';
              agent.opacity = 0;
            } else {
              renderList.push({
                id: agent.config.id,
                name: agent.config.name,
                color: agent.config.color,
                x: agent.x,
                y: agent.y,
                opacity: agent.opacity,
                mode: agent.mode,
              });
            }
          }
        }

        setCursors(renderList);

        if (anyActive || pendingQueue.length > 0) {
          rafRef.current = requestAnimationFrame(tick);
        } else {
          rafRef.current = null;
          setCursors([]);
        }
      };

      rafRef.current = requestAnimationFrame(tick);
    };

    const enqueueElement = (el: HTMLElement) => {
      if (builtElements.has(el) || queuedElements.has(el)) return;
      queuedElements.add(el);
      pendingQueue.push(el);
      ensureLoopRunning();
    };

    // Observe all [data-swarm] elements so scrolling progressively builds the page!
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            observer.unobserve(el);
            enqueueElement(el);
          }
        });
      },
      {
        rootMargin: '0px 0px -40px 0px',
        threshold: 0.05,
      }
    );

    allNodes.forEach((el) => observer.observe(el));

    // Also allow pressing Escape anytime to immediately finish all remaining elements
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        observer.disconnect();
        pendingQueue.length = 0;
        if (rafRef.current !== null) {
          cancelAnimationFrame(rafRef.current);
          rafRef.current = null;
        }
        restoreAll();
        allNodes.forEach((el) => builtElements.add(el));
        setCursors([]);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      observer.disconnect();
      window.removeEventListener('keydown', onKeyDown);
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      restoreAll();
      setCursors([]);
    };
  }, [location.pathname]);

  if (cursors.length === 0) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 pointer-events-none z-[70] overflow-hidden"
      aria-hidden="true"
    >
      {/* Active Wireframe Bounding Boxes & Swiss Alignment Guides */}
      {cursors.map((c) => {
        const box = c.activeRect;
        if (!box || box.width <= 1) return null;

        return (
          <div key={`box-${c.id}`}>
            {box.kind !== 'type' && (
              <>
                <div
                  className="fixed left-0 right-0 h-px opacity-20"
                  style={{ top: box.top, backgroundColor: c.color }}
                />
                <div
                  className="fixed top-0 bottom-0 w-px opacity-20"
                  style={{ left: box.left, backgroundColor: c.color }}
                />
              </>
            )}

            <div
              className="fixed"
              style={{
                left: box.left,
                top: box.top,
                width: box.width,
                height: box.height,
                border:
                  box.kind === 'rule'
                    ? `1px solid ${c.color}`
                    : `1.5px solid ${c.color}`,
                backgroundColor:
                  box.kind === 'media'
                    ? `${c.color}12`
                    : box.kind === 'box'
                    ? `${c.color}08`
                    : 'transparent',
              }}
            >
              {box.kind !== 'rule' && (
                <>
                  <span
                    className="absolute -top-1 -left-1 w-2 h-2 bg-white border"
                    style={{ borderColor: c.color }}
                  />
                  <span
                    className="absolute -top-1 -right-1 w-2 h-2 bg-white border"
                    style={{ borderColor: c.color }}
                  />
                  <span
                    className="absolute -bottom-1 -left-1 w-2 h-2 bg-white border"
                    style={{ borderColor: c.color }}
                  />
                  <span
                    className="absolute -bottom-1 -right-1 w-2 h-2 bg-white border"
                    style={{ borderColor: c.color }}
                  />
                  <div
                    className="absolute -bottom-6 left-1/2 -translate-x-1/2 px-1.5 py-0.5 font-mono text-[10px] font-medium text-white whitespace-nowrap rounded-[2px] shadow-sm"
                    style={{ backgroundColor: c.color }}
                  >
                    {Math.round(box.width)} × {Math.round(box.height)}
                  </div>
                </>
              )}
            </div>
          </div>
        );
      })}

      {/* Multiplayer Agent Cursors */}
      {cursors.map((c) => (
        <div
          key={`cursor-${c.id}`}
          className="fixed top-0 left-0 will-change-transform"
          style={{
            transform: `translate3d(${c.x}px, ${c.y}px, 0)`,
            opacity: c.opacity,
          }}
        >
          {c.mode === 'crosshair' ? (
            <svg
              width="18"
              height="18"
              viewBox="0 0 18 18"
              className="-translate-x-2 -translate-y-2 drop-shadow-sm"
            >
              <path
                d="M9 1V17M1 9H17"
                stroke={c.color}
                strokeWidth="1.75"
                strokeLinecap="round"
              />
              <circle cx="9" cy="9" r="2" fill="#FFFFFF" stroke={c.color} strokeWidth="1.25" />
            </svg>
          ) : c.mode === 'text' ? (
            <div className="flex items-center -translate-y-3">
              <span
                className="w-[2px] h-6 animate-pulse"
                style={{ backgroundColor: c.color }}
              />
            </div>
          ) : (
            <svg
              width="18"
              height="22"
              viewBox="0 0 18 22"
              fill="none"
              className="drop-shadow-sm"
            >
              <path
                d="M1.5 1.5L16 10.5L9.2 12.2L6.2 19.5L1.5 1.5Z"
                fill={c.color}
                stroke="#FFFFFF"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
            </svg>
          )}

          <div
            className="ml-3 -mt-1 inline-flex items-center px-2 py-0.5 rounded-[2px] font-mono text-[10px] font-semibold text-white shadow-sm whitespace-nowrap"
            style={{ backgroundColor: c.color }}
          >
            {c.name}
          </div>
        </div>
      ))}
    </div>
  );
}
