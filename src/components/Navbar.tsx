import { useEffect, useState, type MouseEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

interface NavItem {
  label: string;
  id: string;
  href: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'About', id: 'about', href: '/#about' },
  { label: 'Experience', id: 'experience', href: '/#experience' },
  { label: 'Education', id: 'education', href: '/#education' },
  { label: 'Skills', id: 'skills', href: '/#skills' },
  { label: 'Projects', id: 'project', href: '/#project' },
  { label: 'Activities', id: 'activities', href: '/#activities' },
  { label: 'Certifications', id: 'certifications', href: '/#certifications' },
  { label: 'Archive', id: 'gallery', href: '/#gallery' },
  { label: 'Contact', id: 'contact', href: '/#contact' },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  const handleBrandClick = (event: MouseEvent<HTMLAnchorElement>) => {
    setMenuOpen(false);
    if (location.pathname === '/') {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (location.hash) {
        window.history.replaceState(null, '', '/');
      }
    }
  };

  const handleNavClick = (event: MouseEvent<HTMLAnchorElement>, item: NavItem) => {
    event.preventDefault();
    setMenuOpen(false);

    if (location.pathname === '/') {
      const target = document.getElementById(item.id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        window.history.replaceState(null, '', item.href);
        return;
      }
    }

    navigate(item.href);
  };

  return (
    <header className="sticky top-0 z-40 bg-paper/90 backdrop-blur-md border-b border-rule">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 flex items-center justify-between gap-6">
        <Link
          to="/"
          onClick={handleBrandClick}
          className="group inline-flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-vermilion/50 rounded-sm"
          aria-label="Sawasdichai Amornpradubkool — Home"
        >
          <span className="font-serif text-2xl tracking-tight text-ink group-hover:text-vermilion transition-colors">
            S.A.
          </span>
          <span className="hidden sm:inline-block border-l border-rule-strong pl-3 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-muted">
            QA / IT
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6 xl:gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = location.pathname === '/' && location.hash === `#${item.id}`;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(event) => handleNavClick(event, item)}
                className={`relative py-1 text-[11px] font-mono uppercase tracking-[0.14em] transition-colors ${
                  isActive
                    ? 'text-vermilion'
                    : 'text-ink-secondary hover:text-ink'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[21px] h-[2px] bg-vermilion"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="lg:hidden inline-flex items-center justify-center w-10 h-10 -mr-2 text-ink hover:text-vermilion border border-transparent hover:border-rule rounded-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-vermilion/50"
        >
          {menuOpen ? <X className="w-5 h-5" strokeWidth={1.75} /> : <Menu className="w-5 h-5" strokeWidth={1.75} />}
        </button>
      </div>

      {/* Mobile slide-down editorial menu */}
      <div
        id="mobile-navigation"
        className={`lg:hidden overflow-hidden border-t border-rule bg-paper transition-[max-height,opacity] duration-300 ease-out ${
          menuOpen ? 'max-h-[32rem] opacity-100' : 'max-h-0 opacity-0 border-t-transparent pointer-events-none'
        }`}
      >
        <nav aria-label="Mobile navigation" className="max-w-7xl mx-auto px-6 py-4">
          <ul className="divide-y divide-rule">
            {NAV_ITEMS.map((item, idx) => {
              const isActive = location.pathname === '/' && location.hash === `#${item.id}`;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(event) => handleNavClick(event, item)}
                    tabIndex={menuOpen ? 0 : -1}
                    className={`flex items-center justify-between py-3 text-sm transition-colors ${
                      isActive ? 'text-vermilion font-medium' : 'text-ink hover:text-vermilion'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-[11px] text-ink-muted">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
