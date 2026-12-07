import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Images,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import {
  activityGroupsData,
  certificatesData,
  certificationsData,
  educationData,
  experienceData,
  profileData,
  projectsData,
  skillsData,
} from '../data/portfolioData';
import type { CertificateCategory, LightboxPayload } from '../types';
import { SectionShell } from '../components/SectionShell';
import { ProjectCover } from '../components/ProjectCover';

interface HomePageProps {
  onOpenLightbox: (payload: LightboxPayload) => void;
}

const CERTIFICATE_CATEGORIES: CertificateCategory[] = [
  'All',
  'Robotics',
  'International & Camps',
  'Aviation & Science',
];

export function HomePage({ onOpenLightbox }: HomePageProps) {
  const [selectedCertCategory, setSelectedCertCategory] = useState<CertificateCategory>('All');
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  useEffect(() => {
    document.title = 'Sawasdichai Amornpradubkool | Portfolio';
  }, []);

  const filteredCertificates =
    selectedCertCategory === 'All'
      ? certificatesData
      : certificatesData.filter((cert) => cert.category === selectedCertCategory);

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Clipboard API unavailable; fallback silently
    }
  };

  return (
    <div className="min-h-screen bg-paper text-ink">
      {/* HERO — Swiss Editorial Masthead */}
      <header id="about" className="relative swiss-grid-bg border-b border-rule">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-12 pb-16 md:pt-20 md:pb-24">
          {/* Top Metadata Strip */}
          <div
            data-swarm="rule"
            data-swarm-order="1"
            className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-10 border-b border-rule"
          >
            <div className="inline-flex items-center gap-2.5 font-mono text-xs tracking-wider uppercase text-ink-secondary">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pass opacity-60" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-pass" />
              </span>
              <span>{profileData.statusBadge}</span>
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs text-ink-muted">
              <span>BANGKOK, THAILAND</span>
              <span className="hidden sm:inline text-rule-strong">/</span>
              <span>BU · ITI · GPA 3.81</span>
              <span className="hidden sm:inline text-rule-strong">/</span>
              <span>JASSO RESEARCH ALUMNI</span>
            </div>
          </div>

          {/* Asymmetric 12-Col Hero Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left / Main Editorial Column */}
            <div className="lg:col-span-8 space-y-8">
              <div>
                <p
                  data-swarm="type"
                  data-swarm-order="2"
                  className="font-mono text-xs uppercase tracking-[0.2em] text-vermilion mb-4"
                >
                  {profileData.subtitle}
                </p>
                <h1
                  data-swarm="type"
                  data-swarm-order="3"
                  className="font-serif text-5xl sm:text-6xl md:text-7xl leading-[0.98] tracking-tight text-ink"
                >
                  {profileData.firstName}{' '}
                  <span className="italic text-ink-secondary">{profileData.lastName}</span>
                </h1>
              </div>

              <div
                data-swarm="box"
                data-swarm-order="5"
                className="space-y-4 max-w-2xl text-base md:text-[17px] leading-relaxed text-ink-secondary"
              >
                <p className="text-ink font-medium">{profileData.aboutParagraphs.lead}</p>
                <p>{profileData.aboutParagraphs.body}</p>
              </div>

              {/* Action Row */}
              <div
                data-swarm="box"
                data-swarm-order="6"
                data-swarm-agent="qa"
                className="flex flex-wrap items-center gap-3 pt-2"
              >
                <a
                  href="#experience"
                  className="inline-flex items-center gap-2.5 bg-ink text-paper px-6 py-3 text-sm font-medium rounded-sm hover:bg-vermilion transition-colors"
                >
                  <span>View My Journey</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="#project"
                  className="inline-flex items-center gap-2 bg-surface border border-rule-strong text-ink px-5 py-3 text-sm font-medium rounded-sm hover:border-ink transition-colors"
                >
                  <span>Explore Projects</span>
                </a>
                <a
                  href={profileData.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-3 text-sm font-mono text-ink-secondary hover:text-vermilion transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span>{profileData.githubHandle}</span>
                </a>
              </div>
            </div>

            {/* Right / Portrait & Dossier Card */}
            <div className="lg:col-span-4" data-swarm="media" data-swarm-order="4">
              <div className="bg-surface border border-rule p-4 sm:p-5 rounded-sm shadow-[0_1px_2px_rgba(20,20,19,0.04)]">
                <div className="aspect-[4/4.5] w-full overflow-hidden bg-stone-subtle border border-rule mb-4">
                  <img
                    src={profileData.profileImage}
                    alt={`${profileData.firstName} ${profileData.lastName}`}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="space-y-2.5 pt-1 font-mono text-xs">
                  <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-rule">
                    <a
                      href={profileData.phoneHref}
                      className="inline-flex items-center gap-2 text-ink hover:text-vermilion transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5 text-ink-muted" />
                      <span>{profileData.phone}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(profileData.phone, 'phone')}
                      className="text-ink-muted hover:text-ink transition-colors p-1"
                      aria-label="Copy phone number"
                      title="Copy phone number"
                    >
                      {copiedField === 'phone' ? (
                        <Check className="w-3.5 h-3.5 text-pass" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <a
                      href={profileData.emailHref}
                      className="inline-flex items-center gap-2 text-ink hover:text-vermilion transition-colors truncate"
                    >
                      <Mail className="w-3.5 h-3.5 text-ink-muted shrink-0" />
                      <span className="truncate">{profileData.email}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(profileData.email, 'email')}
                      className="text-ink-muted hover:text-ink transition-colors p-1 shrink-0"
                      aria-label="Copy email address"
                      title="Copy email address"
                    >
                      {copiedField === 'email' ? (
                        <Check className="w-3.5 h-3.5 text-pass" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Swiss Metric Strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 border border-rule bg-surface mt-12 md:mt-16 divide-y md:divide-y-0 md:divide-x divide-rule">
            <div className="p-5" data-swarm="box" data-swarm-order="7" data-swarm-agent="grid">
              <div className="font-mono text-2xl sm:text-3xl font-semibold text-ink">100%</div>
              <div className="font-mono text-[11px] uppercase tracking-wider text-ink-muted mt-1">
                KAIT Trial Accuracy (30/30)
              </div>
            </div>
            <div className="p-5" data-swarm="box" data-swarm-order="8">
              <div className="font-mono text-2xl sm:text-3xl font-semibold text-ink">3.81</div>
              <div className="font-mono text-[11px] uppercase tracking-wider text-ink-muted mt-1">
                B.Sc. IT GPA · Bangkok Univ.
              </div>
            </div>
            <div className="p-5" data-swarm="box" data-swarm-order="9" data-swarm-agent="qa">
              <div className="font-mono text-2xl sm:text-3xl font-semibold text-ink">05</div>
              <div className="font-mono text-[11px] uppercase tracking-wider text-ink-muted mt-1">
                Featured Software & CLI Projects
              </div>
            </div>
            <div className="p-5" data-swarm="box" data-swarm-order="10" data-swarm-agent="grid">
              <div className="font-mono text-2xl sm:text-3xl font-semibold text-ink">17+</div>
              <div className="font-mono text-[11px] uppercase tracking-wider text-ink-muted mt-1">
                Robotics & Academic Awards
              </div>
            </div>
          </div>
        </div>
      </header>

      <main>
        {/* 01 / WORK EXPERIENCE */}
        <SectionShell
          id="experience"
          index="01"
          label="Experience"
          title="Work Experience"
          subtitle="International robotics research placement and academic exchange in Japan."
        >
          <div className="space-y-12">
            {experienceData.map((exp) => (
              <article
                key={exp.id}
                className="bg-surface border border-rule rounded-sm overflow-hidden"
              >
                <div className="p-6 sm:p-8 border-b border-rule">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-xs uppercase tracking-wider text-vermilion font-medium">
                      {exp.dates}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted">
                      <MapPin className="w-3.5 h-3.5" />
                      {exp.location}
                    </span>
                  </div>
                  <h3 className="font-serif text-3xl text-ink tracking-tight">{exp.role}</h3>
                  <p className="text-sm font-medium text-ink-secondary mt-1">{exp.organization}</p>
                </div>

                {/* Hero Cohort Photo */}
                <button
                  type="button"
                  data-swarm="media"
                  onClick={() => onOpenLightbox({ images: [exp.heroImage] })}
                  className="group block w-full text-left overflow-hidden border-b border-rule bg-stone-subtle relative cursor-pointer"
                >
                  <div className="aspect-[16/9] w-full overflow-hidden">
                    <img
                      src={exp.heroImage.src}
                      alt={exp.heroImage.alt}
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                    />
                  </div>
                  <div className="px-6 py-2.5 bg-surface border-t border-rule flex items-center justify-between text-xs font-mono text-ink-muted">
                    <span>{exp.heroImage.caption}</span>
                    <span className="text-ink group-hover:text-vermilion transition-colors">
                      Expand ↗
                    </span>
                  </div>
                </button>

                <div className="p-6 sm:p-8 space-y-8">
                  <p className="text-ink-secondary leading-relaxed">{exp.intro}</p>

                  {/* Research Highlight Editorial Box */}
                  <div
                    data-swarm="box"
                    data-swarm-agent="qa"
                    className="bg-paper border border-rule border-l-2 border-l-vermilion p-5 sm:p-6 space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[11px] uppercase tracking-widest text-vermilion font-semibold">
                        Research Highlight
                      </span>
                      <span className="font-mono text-[11px] text-pass bg-pass/10 px-2 py-0.5 rounded-sm">
                        100% Decision Accuracy
                      </span>
                    </div>
                    <h4 className="font-serif text-2xl text-ink">{exp.researchHighlight.title}</h4>
                    <p className="font-mono text-xs text-ink-muted">{exp.researchHighlight.meta}</p>
                    <p className="text-sm text-ink-secondary leading-relaxed">
                      {exp.researchHighlight.description}
                    </p>
                    <div className="pt-1">
                      <Link
                        to={exp.researchHighlight.route}
                        className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-ink font-semibold hover:text-vermilion transition-colors"
                      >
                        <span>{exp.researchHighlight.linkLabel}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>

                  {/* Exchange Program Highlights */}
                  <div data-swarm="box" data-swarm-agent="grid">
                    <h4 className="font-mono text-xs uppercase tracking-widest text-ink-muted mb-4">
                      {exp.highlightsLabel}
                    </h4>
                    <ul className="divide-y divide-rule border-t border-b border-rule">
                      {exp.highlights.map((item) => (
                        <li
                          key={item.date}
                          className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 text-sm"
                        >
                          <span className="sm:col-span-3 font-mono text-xs text-ink font-medium pt-0.5">
                            {item.date}
                          </span>
                          <span className="sm:col-span-9 text-ink-secondary leading-relaxed">
                            {item.text}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* KAIT Activity Photo Gallery */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3" data-swarm="media">
                    {exp.gallery.map((photo, idx) => (
                      <button
                        key={photo.src}
                        type="button"
                        onClick={() =>
                          onOpenLightbox({
                            images: exp.gallery,
                            startIndex: idx,
                          })
                        }
                        className="group text-left bg-paper border border-rule overflow-hidden rounded-sm hover:border-ink transition-colors cursor-pointer"
                      >
                        <div className="aspect-[4/3] overflow-hidden bg-stone-subtle">
                          <img
                            src={photo.src}
                            alt={photo.alt}
                            loading="lazy"
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                        <p className="p-2 font-mono text-[11px] text-ink-secondary line-clamp-2 leading-snug">
                          {photo.caption.replace('KAIT — ', '')}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </SectionShell>

        {/* 02 / EDUCATION */}
        <SectionShell
          id="education"
          index="02"
          label="Education"
          title="Academic Background"
          subtitle="Consistent academic distinction across university and vocational English program studies."
          altBg
        >
          <div className="divide-y divide-rule border border-rule bg-surface rounded-sm">
            {educationData.map((edu, idx) => (
              <div
                key={edu.institution}
                data-swarm="box"
                data-swarm-agent={idx % 2 === 0 ? 'layout' : 'qa'}
                className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <span className="font-mono text-xs uppercase tracking-wider text-vermilion">
                    {edu.dates}
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl text-ink">{edu.institution}</h3>
                  <p className="text-sm font-medium text-ink-secondary">{edu.degree}</p>
                  {edu.faculty && <p className="text-sm text-ink-muted">{edu.faculty}</p>}
                </div>
                <div className="shrink-0">
                  <span className="inline-block font-mono text-sm font-semibold text-ink bg-stone-subtle border border-rule px-3.5 py-1.5 rounded-sm">
                    {edu.gpa}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </SectionShell>

        {/* 03 / TECHNICAL SKILLS */}
        <SectionShell
          id="skills"
          index="03"
          label="Skills"
          title="Technical Stack"
          subtitle={
            <>
              Compiled from hands-on project work across{' '}
              <a
                href={profileData.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink underline underline-offset-4 decoration-rule-strong hover:decoration-vermilion hover:text-vermilion transition-colors"
              >
                my GitHub repositories
              </a>
              .
            </>
          }
        >
          <div className="divide-y divide-rule border border-rule bg-surface rounded-sm">
            {skillsData.map((group, idx) => (
              <div
                key={group.id}
                data-swarm="box"
                data-swarm-agent={idx % 2 === 0 ? 'grid' : 'layout'}
                className="p-6 sm:p-7 space-y-4"
              >
                <h3 className="font-mono text-xs uppercase tracking-widest text-ink-muted">
                  {group.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="font-mono text-xs text-ink bg-paper border border-rule px-3 py-1.5 rounded-sm hover:border-ink transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
                {group.notes && group.notes.length > 0 && (
                  <ul className="pt-3 border-t border-rule space-y-2 text-sm text-ink-secondary">
                    {group.notes.map((note) => (
                      <li key={note.label} className="leading-relaxed">
                        <span className="font-semibold text-ink">{note.label}:</span> {note.text}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </SectionShell>

        {/* 04 / FEATURED PROJECTS */}
        <SectionShell
          id="project"
          index="04"
          label="Projects"
          title="Featured Projects"
          subtitle="Full-stack platforms, cross-platform mobile apps, and QA/security command-line tools."
          altBg
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projectsData.map((project, index) => {
              const cardContent = (
                <article
                  data-swarm={project.coverType === 'cli' ? 'box' : 'media'}
                  data-swarm-agent={project.coverType === 'cli' ? 'qa' : undefined}
                  className="group h-full flex flex-col bg-surface border border-rule rounded-sm overflow-hidden hover:border-ink transition-colors"
                >
                  <ProjectCover project={project} />
                  <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] uppercase tracking-wider text-vermilion">
                          0{index + 1} / {project.category}
                        </span>
                      </div>
                      <h3 className="font-serif text-2xl text-ink group-hover:text-vermilion transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-sm text-ink-secondary leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    <div className="space-y-4 pt-3 border-t border-rule">
                      <div className="flex flex-wrap gap-1.5">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="font-mono text-[11px] text-ink-muted bg-paper border border-rule px-2 py-0.5 rounded-sm"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <div className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-ink font-medium group-hover:text-vermilion transition-colors">
                        <span>{project.ctaLabel}</span>
                        {project.externalUrl ? (
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        ) : (
                          <ArrowRight className="w-3.5 h-3.5" />
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              );

              if (project.route) {
                return (
                  <Link key={project.id} to={project.route} className="block h-full">
                    {cardContent}
                  </Link>
                );
              }

              return (
                <a
                  key={project.id}
                  href={project.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block h-full"
                >
                  {cardContent}
                </a>
              );
            })}
          </div>
        </SectionShell>

        {/* 05 / ACTIVITIES & CONTRIBUTIONS */}
        <SectionShell
          id="activities"
          index="05"
          label="Activities"
          title="Activities & Contributions"
          subtitle="Innovation pitching, JASSO selection, seminars, and early robotics competitions."
        >
          <div className="space-y-12">
            {activityGroupsData.map((group) => (
              <div key={group.id} className="space-y-5">
                <h3
                  data-swarm="rule"
                  className="font-mono text-xs uppercase tracking-widest text-ink-muted pb-2 border-b border-rule"
                >
                  {group.title}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {group.items.map((item) => {
                    const hasGallery = item.gallery && item.gallery.length > 1;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        data-swarm="media"
                        onClick={() =>
                          onOpenLightbox({
                            images: item.gallery ?? [item.coverImage],
                            startIndex: 0,
                            details: item.details,
                          })
                        }
                        className="group text-left bg-surface border border-rule rounded-sm overflow-hidden hover:border-ink transition-colors flex flex-col cursor-pointer"
                      >
                        <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone-subtle border-b border-rule">
                          <img
                            src={item.coverImage.src}
                            alt={item.coverImage.alt}
                            loading="lazy"
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          {hasGallery && (
                            <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 bg-ink/85 text-paper font-mono text-[11px] px-2.5 py-1 rounded-sm">
                              <Images className="w-3 h-3" />
                              <span>{item.gallery?.length} Photos</span>
                            </span>
                          )}
                        </div>
                        <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                          <div className="space-y-2">
                            <p className="font-mono text-[11px] uppercase tracking-wider text-vermilion">
                              {item.meta}
                            </p>
                            <h4 className="font-serif text-2xl text-ink group-hover:text-vermilion transition-colors">
                              {item.title}
                            </h4>
                            <p className="text-sm text-ink-secondary leading-relaxed">
                              {item.description}
                            </p>
                          </div>
                          <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted group-hover:text-ink transition-colors pt-2">
                            {hasGallery ? 'Open Story & Gallery →' : 'View Photo →'}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </SectionShell>

        {/* 06 / CERTIFICATIONS */}
        <SectionShell
          id="certifications"
          index="06"
          label="Certifications"
          title="IT Certifications"
          subtitle="Verified professional and foundation credentials."
          altBg
        >
          <div className="space-y-6">
            {certificationsData.map((cert) => (
              <div
                key={cert.id}
                data-swarm="box"
                data-swarm-agent="qa"
                className="bg-surface border border-rule rounded-sm overflow-hidden grid grid-cols-1 md:grid-cols-12"
              >
                <button
                  type="button"
                  onClick={() => onOpenLightbox({ images: [cert.image] })}
                  className="group md:col-span-5 bg-stone-subtle border-b md:border-b-0 md:border-r border-rule overflow-hidden cursor-pointer"
                >
                  <img
                    src={cert.image.src}
                    alt={cert.image.alt}
                    loading="lazy"
                    className="w-full h-full object-cover min-h-[220px] group-hover:scale-105 transition-transform duration-500"
                  />
                </button>
                <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-4">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-pass">
                        <ShieldCheck className="w-4 h-4" />
                        <span>{cert.category}</span>
                      </span>
                      <span className="font-mono text-xs text-ink-muted">{cert.date}</span>
                    </div>
                    <h3 className="font-serif text-3xl text-ink">{cert.title}</h3>
                    <p className="text-sm text-ink-secondary leading-relaxed">{cert.description}</p>
                  </div>
                  <div className="pt-4 border-t border-rule flex flex-wrap items-center justify-between gap-3">
                    {cert.verificationCode ? (
                      <span className="font-mono text-xs text-ink-muted">
                        Verify ID: <strong className="text-ink">{cert.verificationCode}</strong>
                      </span>
                    ) : (
                      <span className="font-mono text-xs text-ink-muted">
                        Issuer: <strong className="text-ink">{cert.issuer}</strong>
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => onOpenLightbox({ images: [cert.image] })}
                      className="font-mono text-xs uppercase tracking-wider text-ink hover:text-vermilion transition-colors cursor-pointer"
                    >
                      Inspect Certificate →
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </SectionShell>

        {/* 07 / ACHIEVEMENTS & CERTIFICATES ARCHIVE */}
        <SectionShell
          id="gallery"
          index="07"
          label="Archive"
          title="Achievements & Certificates"
          subtitle={`Complete archive of ${certificatesData.length} robotics, aviation, science, and international certificates.`}
        >
          <div className="space-y-6">
            {/* Editorial Filter Tabs */}
            <div
              data-swarm="rule"
              className="flex flex-wrap items-center gap-2 pb-4 border-b border-rule"
            >
              {CERTIFICATE_CATEGORIES.map((category) => {
                const count =
                  category === 'All'
                    ? certificatesData.length
                    : certificatesData.filter((c) => c.category === category).length;
                const active = selectedCertCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCertCategory(category)}
                    className={`font-mono text-xs px-3.5 py-2 rounded-sm border transition-colors cursor-pointer ${
                      active
                        ? 'bg-ink text-paper border-ink'
                        : 'bg-surface text-ink-secondary border-rule hover:border-ink hover:text-ink'
                    }`}
                  >
                    {category}{' '}
                    <span className={active ? 'text-paper/70' : 'text-ink-muted'}>({count})</span>
                  </button>
                );
              })}
            </div>

            {/* Certificates Grid */}
            <div
              data-swarm="media"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
            >
              {filteredCertificates.map((cert, idx) => (
                <button
                  key={cert.id}
                  type="button"
                  onClick={() =>
                    onOpenLightbox({
                      images: filteredCertificates.map((c) => c.image),
                      startIndex: idx,
                    })
                  }
                  className="group text-left bg-surface border border-rule rounded-sm overflow-hidden hover:border-ink transition-colors flex flex-col cursor-pointer"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-stone-subtle border-b border-rule">
                    <img
                      src={cert.image.src}
                      alt={cert.image.alt}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4 space-y-1 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-vermilion">
                          {cert.category}
                        </span>
                        <span className="font-mono text-[10px] text-ink-muted">{cert.year}</span>
                      </div>
                      <h3 className="font-medium text-sm text-ink group-hover:text-vermilion transition-colors">
                        {cert.title}
                      </h3>
                      <p className="text-xs text-ink-muted mt-0.5 leading-snug">{cert.subtitle}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </SectionShell>

        {/* 08 / CONTACT */}
        <SectionShell
          id="contact"
          index="08"
          label="Contact"
          title="Get In Touch"
          subtitle="Open to Cooperative Education (Co-op) opportunities in Software Testing & Quality Assurance."
          altBg
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <a
              href={profileData.phoneHref}
              data-swarm="box"
              data-swarm-agent="grid"
              className="group bg-surface border border-rule p-6 rounded-sm hover:border-ink transition-colors flex flex-col justify-between gap-6"
            >
              <Phone className="w-5 h-5 text-vermilion" />
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-ink-muted mb-1">
                  Phone
                </p>
                <p className="font-mono text-sm font-medium text-ink group-hover:text-vermilion transition-colors">
                  {profileData.phone}
                </p>
              </div>
            </a>

            <a
              href={profileData.emailHref}
              data-swarm="box"
              data-swarm-agent="layout"
              className="group bg-surface border border-rule p-6 rounded-sm hover:border-ink transition-colors flex flex-col justify-between gap-6"
            >
              <Mail className="w-5 h-5 text-vermilion" />
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-ink-muted mb-1">
                  Email
                </p>
                <p className="font-mono text-sm font-medium text-ink group-hover:text-vermilion transition-colors break-all">
                  {profileData.email}
                </p>
              </div>
            </a>

            <a
              href={profileData.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-swarm="box"
              data-swarm-agent="qa"
              className="group bg-surface border border-rule p-6 rounded-sm hover:border-ink transition-colors flex flex-col justify-between gap-6"
            >
              <Github className="w-5 h-5 text-vermilion" />
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-ink-muted mb-1">
                  GitHub
                </p>
                <p className="font-mono text-sm font-medium text-ink group-hover:text-vermilion transition-colors">
                  {profileData.githubHandle}
                </p>
              </div>
            </a>
          </div>
        </SectionShell>
      </main>
    </div>
  );
}
