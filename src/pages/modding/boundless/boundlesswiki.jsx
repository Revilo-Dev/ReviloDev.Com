import { Link } from 'react-router-dom';
import { ArrowLeft, ChevronRight } from 'lucide-react';
import '../wiki/ModWiki.css';

function BoundlessWiki() {
  return <main className="mod-wiki">
    <div className="wiki-topline">
      <Link to="/Modding"><ArrowLeft size={16} /> Modding</Link>
      <ChevronRight size={16} aria-hidden="true" />
      <Link to="/projects/mc6/wiki">Mythcraft 6 wiki</Link>
      <ChevronRight size={16} aria-hidden="true" />
      <span>Boundless wiki</span>
    </div>
    <header className="wiki-hero bg-base-300">
      <img src="/assets/Boundless.png" alt="Boundless mod icon" />
      <div>
        <p className="wiki-eyebrow">WORK IN PROGRESS</p>
        <h1>Boundless Wiki</h1>
        <p>A unique questing system for Minecraft modpacks and progression.</p>
      </div>
    </header>
    <section className="wiki-section wiki-panel bg-base-300" aria-labelledby="boundless-wip">
      <div className="wiki-article">
        <h2 id="boundless-wip">WIP — guide coming soon</h2>
        <p>The Boundless wiki is a work in progress. In Mythcraft 6, custom quests help you learn familiar and new modded mechanics as you progress at your own pace.</p>
      </div>
      <Link className="btn btn-primary" to="/projects/mc6/wiki"><ArrowLeft size={17} /> Back to Mythcraft 6</Link>
    </section>
  </main>;
}

export default BoundlessWiki;
