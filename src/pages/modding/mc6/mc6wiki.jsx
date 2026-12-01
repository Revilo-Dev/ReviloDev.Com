import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ChevronRight } from 'lucide-react';
import '../wiki/ModWiki.css';

const mods = [
  { name: 'Aura', image: '/assets/aura.png', to: '/projects/aura/wiki', description: 'Unlock skills and abilities, and upgrade them as you level up.' },
  { name: 'Runic', image: '/assets/runic.png', to: '/projects/runic/wiki', description: 'Explore a reworked enchanting system and perfect your equipment.' },
  { name: 'Boundless', image: '/assets/Boundless.png', to: '/projects/boundless/wiki', description: 'A unique questing system that guides you through familiar and new modded mechanics.', wip: true },
  { name: 'Arsenal', image: '/assets/arsenal.png', to: '/projects/arsenal/wiki', description: 'Expand your combat choices with weaponry and tools, and find your ultimate weapon.' },
];

function MC6Wiki() {
  return <main className="mod-wiki">
    <div className="wiki-topline">
      <Link to="/Modding"><ArrowLeft size={16} /> Modding</Link>
      <ChevronRight size={16} aria-hidden="true" />
      <span>Mythcraft 6 wiki</span>
    </div>
    <header className="wiki-hero bg-base-300">
      <img src="/assets/MC6.png" alt="Mythcraft 6 modpack icon" />
      <div>
        <p className="wiki-eyebrow">PROJECTS / MODDING / WIKI</p>
        <h1>Mythcraft 6 Wiki</h1>
        <p>Over 240 mods built around magic, exploration, combat, and progression.</p>
      </div>
    </header>
    <section className="wiki-section wiki-panel bg-base-300" aria-labelledby="mc6-overview">
      <div className="wiki-article">
        <h2 id="mc6-overview">Welcome to Mythcraft 6</h2>
        <p>Mythcraft 6 is a modpack with over 240 mods, built around magic, exploration, combat, and progression.</p>
        <p>Explore hundreds of new biomes, discover new and reworked structures, and progress through a playthrough with the freedom to explore, build and progress at your own pace. At the core of Mythcraft are four custom-built mods: <Link to="/projects/aura/wiki"><strong>Aura</strong></Link>, which adds skills and abilities; <Link to="/projects/runic/wiki"><strong>Runic</strong></Link>, which reworks enchanting; <Link to="/projects/boundless/wiki"><strong>Boundless</strong></Link>, which adds a unique questing system; and <Link to="/projects/arsenal/wiki"><strong>Arsenal</strong></Link>, which expands your choices in combat with weaponry and tools.</p>
        <p>Mythcraft is built around progression. Learn both familiar and new modded mechanics through custom quests, spend your playthrough finding and perfecting the ultimate weapon, and upgrade your skills and abilities by leveling up.</p>
      </div>
    </section>
    <section className="wiki-section" aria-labelledby="mc6-mod-wikis">
      <h2 id="mc6-mod-wikis">Explore the core mod wikis</h2>
      <div className="wiki-card-grid">
        {mods.map((mod) => <Link className="wiki-topic-card bg-base-300" key={mod.name} to={mod.to}>
          <span className="wiki-topic-icon"><img src={mod.image} alt="" loading="lazy" /></span>
          <strong>{mod.name}{mod.wip && <span className="badge badge-soft ml-2">WIP</span>}</strong>
          <p>{mod.description}</p>
          <span className="wiki-card-action">{mod.wip ? 'Wiki in progress' : 'Open wiki'} <ArrowRight className="micro-arrow" size={16} /></span>
        </Link>)}
      </div>
    </section>
  </main>;
}

export default MC6Wiki;
