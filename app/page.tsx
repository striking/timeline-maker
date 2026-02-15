import { TimelinePrototype } from "@/components/timeline-prototype";
import { WaitlistForm } from "@/components/waitlist-form";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "The Timeline Maker",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  description:
    "AI-powered timeline maker that converts plain-language project descriptions into beautiful visual timelines.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD"
  },
  url: "https://thetimelinemaker.com"
};

export default function HomePage() {
  return (
    <main className="page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="hero card">
        <p className="eyebrow">AI timeline maker</p>
        <h1>Create Beautiful Timelines in Seconds</h1>
        <p className="lead">
          Describe your project in plain language. Timeline Maker turns it into a clean, shareable timeline instantly.
        </p>
        <div className="hero-cta">
          <a href="#prototype" className="btn-primary">Try the prototype</a>
          <a href="#waitlist" className="btn-secondary">Join waitlist</a>
        </div>
      </section>

      <section className="section card">
        <p className="eyebrow">The problem</p>
        <h2>Planning tools are broken.</h2>
        <ul>
          <li>Gantt charts are ugly and hard to share.</li>
          <li>MS Project is dying, leaving teams stranded.</li>
          <li>Canva is bloated for serious project planning.</li>
        </ul>
      </section>

      <section className="section card">
        <p className="eyebrow">How it works</p>
        <div className="steps">
          <article><span>1</span><h3>Describe your project</h3></article>
          <article><span>2</span><h3>AI generates your timeline</h3></article>
          <article><span>3</span><h3>Export PNG, PDF, or embed</h3></article>
        </div>
      </section>

      <TimelinePrototype />

      <section id="waitlist" className="section card">
        <p className="eyebrow">Early access</p>
        <h2>Be the first to try Timeline Maker.</h2>
        <WaitlistForm />
      </section>

      <footer className="footer">
        <p>© {new Date().getFullYear()} The Timeline Maker</p>
        <p>Built by <a href="https://grapl.ai" target="_blank" rel="noreferrer">grapl.ai</a></p>
      </footer>
    </main>
  );
}
