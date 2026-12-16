import Link from 'next/link';

const services = [
  { icon: '💻', title: 'Custom Software', text: 'Web apps, platforms and internal tools engineered to fit your business.' },
  { icon: '🤖', title: 'AI Solutions', text: 'Chatbots, automation and machine-learning features that save time and drive growth.' },
  { icon: '⚙️', title: 'Automation', text: 'Connect your systems and remove repetitive manual work with smart workflows.' },
  { icon: '🚀', title: 'Consulting', text: 'Technical guidance to choose the right architecture, tools and roadmap.' },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <img src="/logo.png" alt="MEHA" className="hero-logo" />
          <h1>
            Software & AI that <span className="grad">moves your business forward</span>
          </h1>
          <p>
            MEHA is a software company delivering custom development and AI services —
            from idea to production.
          </p>
          <div className="actions">
            <Link href="/contact" className="btn btn-primary">Get in touch</Link>
            <Link href="#services" className="btn btn-ghost">Our services</Link>
          </div>
        </div>
      </section>

      <section className="block" id="services">
        <div className="container">
          <div className="eyebrow">What we do</div>
          <h2>Services built for growth</h2>
          <div className="grid">
            {services.map((s) => (
              <div className="card" key={s.title}>
                <div className="icon">{s.icon}</div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="container">
        <div className="cta">
          <h2>Have a project in mind?</h2>
          <p>Tell us what you need — we’ll get back to you shortly.</p>
          <Link href="/contact" className="btn btn-primary">Contact us</Link>
        </div>
      </div>
    </>
  );
}
