import { useEffect, useId, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ChevronDown, ChevronRight, ShieldCheck } from 'lucide-react';
import './modding/wiki/ModWiki.css';
import './PrivacyPolicyLayout.css';

export default function PrivacyPolicyLayout({ app, icon, date, summary, sections, children }) {
  const [activeId, setActiveId] = useState(sections[0]?.id);
  const [collapsed, setCollapsed] = useState(false);
  const articleRef = useRef(null);
  const sidebarId = useId();

  useEffect(() => {
    let frame;
    const updateSection = () => {
      frame = undefined;
      const elements = sections.map(({ id }) => articleRef.current?.querySelector(`[id="${id}"]`)).filter(Boolean);
      let current = elements[0];
      for (const element of elements) {
        if (element.getBoundingClientRect().top <= 100) current = element;
      }
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
        current = elements.at(-1);
      }
      setActiveId(current?.id);
    };
    const scheduleUpdate = () => {
      if (frame === undefined) frame = requestAnimationFrame(updateSection);
    };
    updateSection();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, [sections]);

  return <main className="mod-wiki privacy-wiki">
    <div className="wiki-topline"><Link to="/Projects"><ArrowLeft size={16} /> Projects</Link><ChevronRight size={16} aria-hidden="true" /><span>{app} privacy policy</span></div>
    <header className="wiki-hero bg-base-300">
      <span className="privacy-hero-icon">{icon ? <img src={icon} alt="" /> : <ShieldCheck size={48} />}</span>
      <div><p className="wiki-eyebrow">PROJECTS / PRIVACY</p><h1>{app} Privacy Policy</h1><p>{summary}</p></div>
    </header>
    <div className="wiki-layout">
      <aside className="wiki-sidebar bg-base-300" aria-label="Policy sections">
        <button type="button" className="privacy-sidebar-toggle" aria-expanded={!collapsed} aria-controls={sidebarId} onClick={() => setCollapsed(!collapsed)}>
          <span className="privacy-sidebar-title">On this page</span>
          <ChevronDown size={18} className={collapsed ? 'is-collapsed' : ''} aria-hidden="true" />
        </button>
        <div id={sidebarId} className="wiki-sidebar-group" hidden={collapsed}>{sections.map(({ id, title }) => <a key={id} href={`#${id}`} className={activeId === id ? 'active' : undefined} aria-current={activeId === id ? 'location' : undefined}>{title}</a>)}</div>
      </aside>
      <article className="wiki-panel bg-base-300">
        <div className="wiki-article-heading"><span>PRIVACY POLICY</span><h2>{app}</h2><p>{date}</p></div>
        <div ref={articleRef} className="wiki-article privacy-article">{children}</div>
      </article>
    </div>
  </main>;
}
