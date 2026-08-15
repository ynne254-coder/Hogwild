/*
 * County Fair Field Notes style: warm oat paper, ink navy, barn red accents,
 * editorial asymmetry, tactile entry cards, and clear grade-friendly controls.
 */
import { FormEvent, useMemo, useState } from "react";
import { EyeOff, Filter, Plus, RotateCcw, Scale, Sparkles, Trophy } from "lucide-react";

const HOG_ART = [
  "/manus-storage/hogwild-hog-portrait-1_00d1e5df.jpg",
  "/manus-storage/hogwild-hog-portrait-2_50dbbe2a.jpg",
  "/manus-storage/hogwild-hog-portrait-3_dfa710d2.jpg",
];

type Hog = {
  id: number;
  name: string;
  weight: number;
  specialty: string;
  greased: boolean;
  medal: string;
  art: string;
  temperament: string;
};

const starterHogs: Hog[] = [
  { id: 1, name: "Babe", weight: 2.0, specialty: "Being incredibly cute", greased: false, medal: "bronze", art: HOG_ART[0], temperament: "Quiet at the gate, quick to charm the crowd." },
  { id: 2, name: "Porkchop", weight: 1.6, specialty: "Making friends", greased: true, medal: "silver", art: HOG_ART[1], temperament: "Friendly, curious, and first to greet a visitor." },
  { id: 3, name: "Cherub", weight: 0.7, specialty: "Flying", greased: false, medal: "gold", art: HOG_ART[2], temperament: "Light on her feet with a show-ring strut." },
  { id: 4, name: "Piggy smalls", weight: 5.1, specialty: "Rapping", greased: true, medal: "platinum", art: HOG_ART[0], temperament: "A natural performer with impeccable timing." },
  { id: 5, name: "Trouble", weight: 1.7, specialty: "Racing", greased: true, medal: "gold", art: HOG_ART[1], temperament: "Energetic, expressive, and very food motivated." },
  { id: 6, name: "Piglet", weight: 2.2, specialty: "Bravery and friendship", greased: false, medal: "silver", art: HOG_ART[2], temperament: "Steady, sweet, and happiest in the shade." },
  { id: 7, name: "Peppa", weight: 3.7, specialty: "Being adventurous", greased: false, medal: "wood", art: HOG_ART[0], temperament: "Always ready to explore a new corner of the fair." },
  { id: 8, name: "Truffle Shuffle", weight: 4.0, specialty: "Peeling oranges", greased: true, medal: "gold", art: HOG_ART[1], temperament: "Focused, clever, and excellent at finding snacks." },
  { id: 9, name: "Bailey", weight: 2.3, specialty: "Finding truffles", greased: false, medal: "bronze", art: HOG_ART[2], temperament: "Patient and observant when the scent is right." },
  { id: 10, name: "Galaxy Note", weight: 1.9, specialty: "Cuddling", greased: true, medal: "diamond", art: HOG_ART[0], temperament: "A soft-hearted favorite with a calm presence." },
  { id: 11, name: "Leggo My Eggo", weight: 3.3, specialty: "Babysitting", greased: true, medal: "platinum", art: HOG_ART[1], temperament: "Reliable, attentive, and always on breakfast duty." },
  { id: 12, name: "Augustus Gloop", weight: 4.1, specialty: "Making friends with ducks", greased: true, medal: "wood", art: HOG_ART[2], temperament: "Big personality, gentle manners, excellent company." },
];

const sortHogs = (hogs: Hog[], sortBy: string) => [...hogs].sort((a, b) => {
  if (sortBy === "weight") return a.weight - b.weight;
  if (sortBy === "name") return a.name.localeCompare(b.name);
  return a.name.localeCompare(b.name);
});

function HogCard({ hog, expanded, onToggle, onHide }: { hog: Hog; expanded: boolean; onToggle: () => void; onHide: () => void }) {
  return (
    <article className={`ui card hog-card ${expanded ? "hog-card--expanded" : ""}`} data-testid={`hog-card-${hog.id}`}>
      <button className="hog-card__main" type="button" onClick={onToggle} aria-expanded={expanded} aria-controls={`details-${hog.id}`}>
        <div className="hog-card__image-wrap"><span className="card-seal" aria-hidden="true">H</span>
          <img src={hog.art} alt={`${hog.name}, a county fair show hog`} className="hog-card__image" />
          <span className="entry-number">#{String(hog.id).padStart(2, "0")}</span>
          {hog.greased && <span className="greased-stamp">Greased</span>}
        </div>
        <div className="hog-card__copy">
          <p className="eyebrow">Fair entry</p>
          <h2>{hog.name}</h2>
          <p className="specialty">Specialty: <strong>{hog.specialty}</strong></p>
          <div className="hog-card__meta"><span><Scale size={15} /> {hog.weight} lbs</span><span><Trophy size={15} /> {hog.medal}</span></div>
          <span className="reveal-hint">{expanded ? "Close details" : "Toggle Details"}</span>
        </div>
      </button>
      <button className="hide-button" type="button" onClick={onHide} aria-label={`Hide ${hog.name}`} title={`Hide ${hog.name}`}><EyeOff size={16} /> Hide This Hog</button>
      {expanded && <div id={`details-${hog.id}`} className="hog-card__details"><strong>Ring notes</strong><p>{hog.temperament}</p><span className="detail-pill">{hog.greased ? "Ready for the grease class" : "Clean coat entry"}</span></div>}
    </article>
  );
}

export default function Home() {
  const [hogs, setHogs] = useState<Hog[]>(starterHogs);
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [showGreased, setShowGreased] = useState(false);
  const [sortBy, setSortBy] = useState("");
  const [name, setName] = useState("");
  const [weight, setWeight] = useState("");
  const [specialty, setSpecialty] = useState("");
  const [greased, setGreased] = useState(false);
  const [message, setMessage] = useState("");

  const visibleHogs = useMemo(() => {
    const filtered = hogs.filter((hog) => !showGreased || hog.greased);
    return sortHogs(filtered, sortBy);
  }, [hogs, showGreased, sortBy]);

  const addHog = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const parsedWeight = Number(weight);
    if (!trimmedName || !parsedWeight || parsedWeight < 1 || !specialty.trim()) {
      setMessage("Add a name, specialty, and a weight before entering a hog.");
      return;
    }
    const next: Hog = { id: Date.now(), name: trimmedName, weight: parsedWeight, specialty: specialty.trim(), greased, medal: "New fair entry", art: HOG_ART[hogs.length % HOG_ART.length], temperament: "Still writing the ring notes—watch this space." };
    setHogs((current) => [...current, next]);
    setName(""); setWeight(""); setSpecialty(""); setGreased(false);
    setMessage(`${trimmedName} is now on the fairground map.`);
  };

  const resetHogs = () => { setHogs(starterHogs); setShowGreased(false); setSortBy(""); setExpandedId(null); setMessage("The original fair entries are back on the board."); };

  return (
    <div className="site-shell">
      <header className="topbar"><a className="brand" href="#top" aria-label="Hogwild home"><img src="/manus-storage/hogwild-mark_9d15e4b1.png" alt="" /><span>Hogwild<small>County Fair Registry</small></span></a><span className="topbar-note">Entry board / 2026 season</span></header>
      <main id="top" className="page-wrap">
        <section className="hero-panel">
          <div className="hero-copy"><p className="eyebrow">The annual county fair</p><h1>Meet the<br /><em>contenders.</em></h1><p className="hero-lede">A living field guide to the clever, curious, and very well-fed hogs making their mark this season.</p><a className="scroll-link" href="#entries">↓ Browse the entry board</a></div>
          <div className="hero-art"><img src="/manus-storage/hogwild-hero_e9b27fab.jpg" alt="A show hog beside a red barn at the county fair" /><span className="hero-ticket">HOG / 2026<br /><strong>FIELD NOTES</strong></span></div>
        </section>
        <section className="board-layout" id="entries">
          <aside className="control-rail" aria-label="Entry board controls">
            <div className="rail-heading"><p className="eyebrow">The registry</p><h2>Entry<br /><span>board</span></h2><p className="rail-count"><strong>{visibleHogs.length}</strong> of {hogs.length} hogs showing</p></div>
            <div className="control-group"><span className="tool-caption">Judge's tool 01</span><label htmlFor="greased-filter"><Filter size={15} /> Show Greased</label><input id="greased-filter" type="checkbox" checked={showGreased} onChange={() => setShowGreased((current) => !current)} /></div>
            <div className="control-group"><span className="tool-caption">Judge's tool 02</span><label htmlFor="sort-hogs"><Sparkles size={15} /> Sort By</label><select id="sort-hogs" value={sortBy} onChange={(e) => setSortBy(e.target.value)}><option value="">Choose order</option><option value="weight">weight</option><option value="name">name</option></select></div>
            <button type="button" className="reset-button" onClick={resetHogs}><RotateCcw size={15} /> Reset board</button>
            <div className="rail-rule" /><p className="rail-note">Tap any card to read the ring notes. Hide a hog when you need a cleaner judging view.</p>
          </aside>
          <div className="entry-field">
            {visibleHogs.length ? <div className="ui grid container hog-grid">{visibleHogs.map((hog) => <div className="ui eight wide column" key={hog.id}><HogCard hog={hog} expanded={expandedId === hog.id} onToggle={() => setExpandedId(expandedId === hog.id ? null : hog.id)} onHide={() => setHogs((current) => current.filter((entry) => entry.id !== hog.id))} /></div>)}</div> : <div className="empty-state"><h2>No entries in this view.</h2><p>Try another coat filter or reset the board.</p><button type="button" onClick={resetHogs}>Show all hogs</button></div>}
            <section className="add-panel" aria-labelledby="add-heading"><span className="placard-strip" aria-hidden="true">COUNTY FAIR / ENTRY DESK</span><div><p className="eyebrow">New arrival</p><h2 id="add-heading">Enter a hog.</h2><p>Have a contender of your own? Add them to the board.</p></div><form className="hog-form" onSubmit={addHog}><label>Name<input aria-label="Hog name" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Maple" /></label><label>Weight (lbs)<input aria-label="Hog weight" type="number" min="1" value={weight} onChange={(e) => setWeight(e.target.value)} placeholder="275" /></label><label>Specialty<input aria-label="Hog specialty" value={specialty} onChange={(e) => setSpecialty(e.target.value)} placeholder="e.g. Ham" /></label><label className="check-label"><input aria-label="Greased hog" type="checkbox" checked={greased} onChange={(e) => setGreased(e.target.checked)} /> Greased entry</label><button className="add-button" type="submit"><Plus size={18} /> Add to board</button></form>{message && <p className="form-message" role="status">{message}</p>}</section>
          </div>
        </section>
      </main>
      <footer className="footer"><span>Hogwild County Fair Registry</span><span>Built for the ring, one entry at a time.</span></footer>
    </div>
  );
}
