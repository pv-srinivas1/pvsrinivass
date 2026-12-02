import React, { useState } from 'react';
import { portfolioData } from './portfolioData';

const THEME_CONFIG = {
  nihory_classic: {
    page: 'bg-[#FFFAFA] text-[#54423D]',
    card: 'bg-white border border-stone-200 shadow-sm',
    accent: 'text-[#3742fa]',
    button: 'bg-[#3742fa] hover:bg-[#2a34d6] text-white',
    pill: 'bg-indigo-50 text-[#3742fa]',
    border: 'border-stone-200',
    muted: 'text-[#6e5a54]',
    layout: 'nihory',
  },
  priyanshu_dark: {
    page: 'bg-[#09090b] text-zinc-100',
    card: 'bg-[#111113] border border-zinc-800',
    accent: 'text-emerald-400',
    button: 'bg-emerald-500 hover:bg-emerald-400 text-zinc-950',
    pill: 'bg-zinc-900 border border-zinc-800 text-zinc-200',
    border: 'border-zinc-800',
    muted: 'text-zinc-400',
    layout: 'priyanshu',
  },
  academic_pages: {
    page: 'bg-white text-[#494e52]',
    card: 'bg-slate-50 border border-slate-200',
    accent: 'text-[#2f7f93]',
    button: 'bg-[#2f7f93] hover:bg-[#256677] text-white',
    pill: 'bg-slate-100 text-slate-700',
    border: 'border-slate-200',
    muted: 'text-slate-600',
    layout: 'sidebar',
  },
  vcard_dark: {
    page: 'bg-[#121212] text-[#fafafa]',
    card: 'bg-[#1e1e1f] border border-[#383838]',
    accent: 'text-[#ffdb70]',
    button: 'bg-[#ffdb70] hover:bg-[#f2cc59] text-[#121212]',
    pill: 'bg-[#2b2b2c] border border-[#383838] text-[#ffdb70]',
    border: 'border-[#383838]',
    muted: 'text-zinc-300',
    layout: 'vcard',
  },
  developer_folio: {
    page: 'bg-white text-slate-800',
    card: 'bg-white border border-slate-200 shadow-sm',
    accent: 'text-[#55198b]',
    button: 'bg-[#55198b] hover:bg-[#431270] text-white',
    pill: 'bg-[#f4f3ff] text-[#55198b]',
    border: 'border-slate-200',
    muted: 'text-slate-600',
    layout: 'standard',
  },
  hugo_academic_cv: {
    page: 'bg-[#f8fafc] text-slate-800',
    card: 'bg-white border border-slate-200 shadow-sm',
    accent: 'text-indigo-600',
    button: 'bg-indigo-600 hover:bg-indigo-700 text-white',
    pill: 'bg-indigo-50 text-indigo-700',
    border: 'border-slate-200',
    muted: 'text-slate-600',
    layout: 'sidebar',
  },
  hacker_terminal: {
    page: 'bg-[#050806] text-emerald-300 font-mono',
    card: 'bg-[#0a120d] border border-emerald-500/30',
    accent: 'text-emerald-400',
    button: 'bg-emerald-500 text-black',
    pill: 'bg-emerald-950 border border-emerald-500/30 text-emerald-300',
    border: 'border-emerald-500/30',
    muted: 'text-emerald-400/75',
    layout: 'standard',
  },
  minimalist_tech: {
    page: 'bg-white text-slate-900',
    card: 'bg-slate-50 border border-slate-200',
    accent: 'text-slate-900',
    button: 'bg-slate-900 text-white',
    pill: 'bg-slate-100 text-slate-800',
    border: 'border-slate-200',
    muted: 'text-slate-600',
    layout: 'standard',
  },
  creative_modern: {
    page: 'bg-[#090814] text-slate-100',
    card: 'bg-white/5 border border-white/10',
    accent: 'text-fuchsia-400',
    button: 'bg-fuchsia-600 hover:bg-fuchsia-500 text-white',
    pill: 'bg-fuchsia-500/15 text-fuchsia-300 border border-fuchsia-500/30',
    border: 'border-white/10',
    muted: 'text-slate-300',
    layout: 'standard',
  },
  bento_grid: {
    page: 'bg-[#070b14] text-slate-100',
    card: 'bg-[#0f1629] border border-white/10',
    accent: 'text-blue-400',
    button: 'bg-blue-600 hover:bg-blue-500 text-white',
    pill: 'bg-blue-500/10 border border-blue-500/20 text-blue-300',
    border: 'border-white/10',
    muted: 'text-slate-300',
    layout: 'standard',
  },
};

export default function App() {
  const p = portfolioData;
  const cfg = THEME_CONFIG[p.theme_id] || THEME_CONFIG.bento_grid;
  const extra = p.content_json || {};
  const customLinks = Array.isArray(extra.customLinks) ? extra.customLinks : [];
  const customSections = Array.isArray(extra.customSections) ? extra.customSections : [];
  const [vcardTab, setVcardTab] = useState('about');
  const initials = (p.full_name || 'P').split(/\s+/).filter(Boolean).slice(0, 2).map((x) => x[0].toUpperCase()).join('');

  const links = [
    p.social_links?.github ? { label: 'GitHub', url: p.social_links.github } : null,
    p.social_links?.linkedin ? { label: 'LinkedIn', url: p.social_links.linkedin } : null,
    p.social_links?.twitter ? { label: 'Twitter', url: p.social_links.twitter } : null,
    p.social_links?.website ? { label: 'Website', url: p.social_links.website } : null,
    ...customLinks.filter((l) => l && l.url),
  ].filter(Boolean);

  const renderProjects = () => (
    p.projects?.length > 0 && (
      <section className="space-y-5">
        <h2 className="text-2xl font-bold">Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {p.projects.map((proj, idx) => (
            <div key={proj.id || idx} className={`rounded-2xl p-6 space-y-3 ${cfg.card}`}>
              <h3 className="text-lg font-bold">{proj.title}</h3>
              <p className={`text-sm leading-relaxed ${cfg.muted}`}>{proj.description}</p>
              <div className="flex flex-wrap gap-1.5">
                {(proj.technologies || []).map((t, i) => (
                  <span key={i} className={`text-xs px-2.5 py-0.5 rounded-md font-semibold ${cfg.pill}`}>{t}</span>
                ))}
              </div>
              <div className={`flex gap-4 text-xs font-bold pt-2 ${cfg.accent}`}>
                {proj.demo_url && <a href={proj.demo_url} target="_blank" rel="noreferrer" className="hover:underline">Live Demo</a>}
                {proj.github_url && <a href={proj.github_url} target="_blank" rel="noreferrer" className="hover:underline">Source Code</a>}
              </div>
            </div>
          ))}
        </div>
      </section>
    )
  );

  const renderExperienceAndEdu = () => (
    (p.experience?.length > 0 || p.education?.length > 0) && (
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {p.experience?.length > 0 && (
          <div className="space-y-3">
            <h2 className="text-xl font-bold">Experience</h2>
            {p.experience.map((exp, i) => (
              <div key={i} className={`rounded-xl p-5 ${cfg.card}`}>
                <h3 className="font-bold">{exp.role}</h3>
                <p className={`text-sm font-semibold ${cfg.accent}`}>{exp.company}</p>
                <p className={`text-xs mt-0.5 ${cfg.muted}`}>{exp.duration}</p>
                <p className={`text-sm mt-2 ${cfg.muted}`}>{exp.description}</p>
              </div>
            ))}
          </div>
        )}
        {p.education?.length > 0 && (
          <div className="space-y-3">
            <h2 className="text-xl font-bold">Education</h2>
            {p.education.map((edu, i) => (
              <div key={i} className={`rounded-xl p-5 ${cfg.card}`}>
                <h3 className="font-bold">{edu.degree}</h3>
                <p className={`text-sm font-semibold ${cfg.accent}`}>{edu.institution}</p>
                <p className={`text-xs mt-0.5 ${cfg.muted}`}>{edu.year}</p>
              </div>
            ))}
          </div>
        )}
      </section>
    )
  );

  if (cfg.layout === 'sidebar' || cfg.layout === 'vcard') {
    return (
      <div className={`min-h-screen font-sans ${cfg.page}`}>
        <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <aside className={`lg:col-span-4 rounded-3xl p-7 space-y-5 lg:sticky lg:top-8 ${cfg.card}`}>
            <div className="text-center space-y-3">
              {p.avatar_url ? (
                <img src={p.avatar_url} alt={p.full_name} className="w-28 h-28 rounded-3xl mx-auto object-cover" />
              ) : (
                <div className={`w-28 h-28 rounded-3xl mx-auto flex items-center justify-center text-3xl font-extrabold ${cfg.button}`}>{initials}</div>
              )}
              <h1 className="text-2xl font-bold">{p.full_name}</h1>
              <p className={`text-sm font-semibold ${cfg.accent}`}>{p.headline}</p>
            </div>
            <div className={`border-t pt-4 space-y-2 text-xs ${cfg.border}`}>
              {p.contact_email && <p>Email: <a href={'mailto:' + p.contact_email} className={cfg.accent}>{p.contact_email}</a></p>}
              {extra.phone && <p>Phone: {extra.phone}</p>}
              {extra.location && <p>Location: {extra.location}</p>}
            </div>
            <div className="flex flex-wrap gap-2">
              {links.map((lnk, idx) => (
                <a key={idx} href={lnk.url} target="_blank" rel="noreferrer" className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${cfg.pill}`}>
                  {lnk.label}
                </a>
              ))}
            </div>
          </aside>

          <main className={`lg:col-span-8 rounded-3xl p-7 space-y-8 ${cfg.card}`}>
            {cfg.layout === 'vcard' && (
              <div className="flex flex-wrap gap-2">
                {['about', 'resume', 'portfolio'].map((t) => (
                  <button
                    key={t}
                    onClick={() => setVcardTab(t)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-bold capitalize ${vcardTab === t ? cfg.button : cfg.pill}`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            )}
            {(cfg.layout !== 'vcard' || vcardTab === 'about') && (
              <section className="space-y-4">
                <h2 className="text-2xl font-bold">About</h2>
                <p className={`leading-relaxed ${cfg.muted}`}>{p.bio}</p>
                <div className="flex flex-wrap gap-2">
                  {(p.skills || []).map((s, idx) => (
                    <span key={idx} className={`px-3 py-1 rounded-lg text-xs font-semibold ${cfg.pill}`}>{s}</span>
                  ))}
                </div>
              </section>
            )}
            {(cfg.layout !== 'vcard' || vcardTab === 'portfolio') && renderProjects()}
            {(cfg.layout !== 'vcard' || vcardTab === 'resume') && renderExperienceAndEdu()}
            {p.certifications?.length > 0 && (
              <section className="space-y-2">
                <h2 className="text-xl font-bold">Certifications</h2>
                <ul className={`space-y-1 text-sm ${cfg.muted}`}>
                  {p.certifications.map((c, i) => <li key={i}>• {c.name}{c.issuer ? ` — ${c.issuer}` : ''}</li>)}
                </ul>
              </section>
            )}
            {customSections.map((sec, idx) => (
              <section key={idx} className="space-y-2">
                <h2 className="text-xl font-bold">{sec.title}</h2>
                <ul className={`space-y-1 text-sm ${cfg.muted}`}>
                  {(sec.items || []).map((item, j) => <li key={j}>• {item}</li>)}
                </ul>
              </section>
            ))}
          </main>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen font-sans ${cfg.page}`}>
      <div className="max-w-5xl mx-auto px-6 py-12 space-y-14">
        <header className={`flex flex-wrap justify-between items-center gap-6 border-b pb-8 ${cfg.border}`}>
          <div className="space-y-2">
            <h1 className="text-4xl font-extrabold">{p.full_name}</h1>
            <p className={`text-lg font-semibold ${cfg.accent}`}>{p.headline}</p>
            {extra.location && <p className={`text-xs ${cfg.muted}`}>{extra.location}</p>}
          </div>
          <div className="flex flex-wrap gap-2.5">
            {links.map((lnk, idx) => (
              <a key={idx} href={lnk.url} target="_blank" rel="noreferrer" className={`px-3.5 py-2 rounded-lg text-xs font-semibold ${cfg.pill}`}>
                {lnk.label}
              </a>
            ))}
            {p.contact_email && (
              <a href={'mailto:' + p.contact_email} className={`px-4 py-2 rounded-lg text-sm font-semibold ${cfg.button}`}>
                Contact
              </a>
            )}
          </div>
        </header>

        <section className="space-y-4">
          <h2 className="text-xl font-bold">About Me</h2>
          <p className={`leading-relaxed ${cfg.muted}`}>{p.bio}</p>
          <div className="flex flex-wrap gap-2 pt-2">
            {(p.skills || []).map((s, idx) => (
              <span key={idx} className={`px-3 py-1 rounded-md text-xs font-semibold ${cfg.pill}`}>{s}</span>
            ))}
          </div>
        </section>

        {renderProjects()}
        {renderExperienceAndEdu()}

        {p.certifications?.length > 0 && (
          <section className="space-y-3">
            <h2 className="text-xl font-bold">Certifications</h2>
            <ul className={`space-y-1 text-sm ${cfg.muted}`}>
              {p.certifications.map((c, i) => <li key={i}>• {c.name}{c.issuer ? ` — ${c.issuer}` : ''}</li>)}
            </ul>
          </section>
        )}

        {customSections.map((sec, idx) => (
          <section key={idx} className="space-y-3">
            <h2 className="text-xl font-bold">{sec.title}</h2>
            <ul className={`space-y-1 text-sm ${cfg.muted}`}>
              {(sec.items || []).map((item, j) => <li key={j}>• {item}</li>)}
            </ul>
          </section>
        ))}

        <footer className={`border-t pt-8 text-center text-xs ${cfg.border} ${cfg.muted}`}>
          {p.contact_email || p.full_name}
        </footer>
      </div>
    </div>
  );
}
