import React, { useEffect } from 'react';

const experience = [
  {
    company: "JD Gurus Inc",
    role: "Engineering Team Lead | Lead DevOps Engineer",
    period: "JUNE 2024 – PRESENT",
    location: "NILES, IL",
    summary: "Architecting cloud-native infrastructure and leading cross-functional engineering teams.",
    points: [
      "Orchestrated cloud-native infrastructure for 2,500+ POS installations, maintaining 99.9% uptime across 25+ states.",
      "Spearheaded the transition to containerized microservices on AWS and Azure, driving global scalability.",
      "Modernized deployment workflows utilizing Terraform and Ansible, achieving a 60% reduction in production latency.",
      "Engineered industrial-grade CI/CD pipelines with integrated automated testing gates.",
      "Directed the development of cloud monitoring strategies, reducing MTTR by 45% through data-driven insight."
    ]
  },
  {
    company: "Americaneagle.com",
    role: "DevOps Engineer | Infrastructure Strategist",
    period: "AUGUST 2022 – AUGUST 2023",
    location: "DES PLAINES, IL",
    summary: "Managing high-availability infrastructure for enterprise-scale e-commerce platforms.",
    points: [
      "Optimized infrastructure for 200+ projects, leveraging AWS and GCP to ensure peak performance.",
      "Implemented zero-downtime deployment strategies for enterprise clients, including high-profile retail brands.",
      "Automated infrastructure provisioning with IaC, ensuring consistency and security across dev/stage/prod environments.",
      "Collaborated with security teams to implement rigorous compliance and vulnerability management protocols."
    ]
  },
  {
    company: "S.P. Retail Stores (Vaper)",
    role: "Software Engineer | Digital Systems Lead",
    period: "MARCH 2021 – AUGUST 2022",
    location: "DES PLAINES, IL",
    summary: "Driving digital modernization and performance optimization for retail ecosystems.",
    points: [
      "Engineered full-stack retail solutions, significantly improving user engagement and conversion metrics.",
      "Integrated complex third-party APIs for inventory and logistics, streamlining business operations.",
      "Led the migration to modern frontend frameworks, resulting in a 40% improvement in lighthouse performance scores."
    ]
  }
];

const impactProjects = [
  {
    title: "Global POS Infrastructure",
    description: "Cloud-native restaurant platform supporting 2,500+ locations with 99.9% availability via Kubernetes microservices.",
    metric: "99.9% Uptime",
    tags: ["Kubernetes", "AWS", "Scale"]
  },
  {
    title: "Enterprise IaC Framework",
    description: "Standardized Infrastructure-as-Code ecosystem using Terraform and Ansible, reducing deployment window by 60%.",
    metric: "60% Faster Delivery",
    tags: ["Terraform", "Automation"]
  },
  {
    title: "Performance Monitoring Hub",
    description: "Custom observability stack for real-time alerting and performance analytics across disparate cloud environments.",
    metric: "45% Lower MTTR",
    tags: ["CloudWatch", "Observability"]
  }
];

function App() {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));
  }, []);

  return (
    <div className="portfolio">
      <nav>
        <div className="container nav-inner">
          <div style={{ fontWeight: 800, fontSize: '1.25rem', letterSpacing: '-0.02em' }}>HARSHIL PATEL</div>
          <div className="nav-links">
            <a href="#vision">Philosophy</a>
            <a href="#experience">Leadership</a>
            <a href="#projects">Initiatives</a>
            <a href="#contact">Consult</a>
          </div>
        </div>
      </nav>

      <header className="container hero reveal">
        <div className="hero-sub">— Engineering Lead & DevOps Strategist</div>
        <h1>Scaling Enterprise <br /> Infrastructure.</h1>
        <p>Architecting high-availability systems, leading high-performance teams, and driving operational excellence through automation and cloud-native innovation.</p>
        <div style={{ display: 'flex', gap: '1.5rem' }}>
          <a href="#experience" className="btn" style={{ background: 'var(--accent)', color: 'white', padding: '1.25rem 2.5rem', fontWeight: 700, textDecoration: 'none' }}>Explore Impact</a>
          <a href="mailto:harshpatel3001@gmail.com" className="btn" style={{ border: '1px solid var(--accent)', padding: '1.25rem 2.5rem', fontWeight: 700, textDecoration: 'none', color: 'var(--accent)' }}>Collaborate</a>
        </div>
      </header>

      <section id="vision" className="container animate-on-scroll" style={{ opacity: 0 }}>
        <div className="exp-grid">
          <div className="exp-meta">Engineering Philosophy</div>
          <div className="exp-content">
            <h2 style={{ marginBottom: '2rem' }}>Resilient Architecture. <br /> Predictable Delivery.</h2>
            <p style={{ fontSize: '1.5rem', lineHeight: '1.6', color: 'var(--text-main)', marginBottom: '3rem' }}>
              I focus on bridging the gap between complex engineering challenges and business goals. By prioritizing **scalability, observability, and automation**, I ensure that infrastructure is not just a utility, but a competitive advantage.
            </p>
            <div style={{ display: 'flex', gap: '3rem', flexWrap: 'wrap' }}>
              <div>
                <div style={{ fontSize: '2.5rem', fontWeight: 800 }}>99.9%</div>
                <div className="exp-meta" style={{ fontSize: '0.65rem' }}>Availability SLA</div>
              </div>
              <div>
                <div style={{ fontSize: '2.5rem', fontWeight: 800 }}>2.5k+</div>
                <div className="exp-meta" style={{ fontSize: '0.65rem' }}>Global Nodes</div>
              </div>
              <div>
                <div style={{ fontSize: '2.5rem', fontWeight: 800 }}>60%</div>
                <div className="exp-meta" style={{ fontSize: '0.65rem' }}>Deployment Lift</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="experience" className="container" style={{ background: 'var(--bg-sub)', paddingLeft: '5%', paddingRight: '5%', marginLeft: '-6%', marginRight: '-6%', width: '112%' }}>
        <div className="container">
          <h2 className="animate-on-scroll" style={{ opacity: 0 }}>Strategic Leadership</h2>
          {experience.map((exp, i) => (
            <div key={i} className="exp-grid animate-on-scroll" style={{ opacity: 0, marginBottom: '8rem' }}>
              <div className="exp-meta">
                {exp.period} <br />
                {exp.location}
              </div>
              <div className="exp-content">
                <h3>{exp.role}</h3>
                <p style={{ color: 'var(--accent-gold)', fontWeight: 700, fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{exp.company}</p>
                <p style={{ fontStyle: 'italic', marginBottom: '2rem' }}>{exp.summary}</p>
                <ul style={{ listStyle: 'none', padding: 0 }}>
                  {exp.points.map((p, j) => (
                    <li key={j} style={{ marginBottom: '1rem', paddingLeft: '1.5rem', position: 'relative' }}>
                      <span style={{ position: 'absolute', left: 0, color: 'var(--accent-gold)' }}>—</span>
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="projects" className="container">
        <h2 className="animate-on-scroll" style={{ opacity: 0, textAlign: 'center', marginBottom: '5rem' }}>Core Initiatives</h2>
        <div className="project-grid animate-on-scroll" style={{ opacity: 0 }}>
          {impactProjects.map((p, i) => (
            <div key={i} className="project-item">
              <div className="exp-meta" style={{ marginBottom: '1rem' }}>Key Result: {p.metric}</div>
              <h3>{p.title}</h3>
              <p style={{ margin: '1.5rem 0' }}>{p.description}</p>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                {p.tags.map((t, j) => <span key={j} style={{ fontSize: '0.7rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em' }}>[{t}]</span>)}
              </div>
            </div>
          ))}
          <div className="project-item" style={{ background: 'var(--accent)', color: 'white' }}>
            <div className="exp-meta" style={{ color: 'white', opacity: 0.6 }}>Technical Repository</div>
            <h3 style={{ color: 'white' }}>Source Operations</h3>
            <p style={{ margin: '1.5rem 0', color: 'rgba(255,255,255,0.7)' }}>A comprehensive overview of the technical architectures and DevOps practices powering these initiatives.</p>
            <a href="https://github.com/harshilamericaneagle-maker" target="_blank" className="btn" style={{ fontWeight: 800, color: 'white', borderBottom: '2px solid white', textDecoration: 'none' }}>View Repositories</a>
          </div>
        </div>
      </section>

      <footer id="contact" style={{ padding: '8rem 0', background: 'var(--accent)', color: 'white' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <div className="hero-sub" style={{ color: 'white', opacity: 0.6, marginBottom: '2rem' }}>Strategic Consultation</div>
          <h2 style={{ fontSize: '3.5rem', color: 'white' }}>Ready to Scale?</h2>
          <div style={{ display: 'flex', gap: '4rem', justifyContent: 'center', marginTop: '4rem', flexWrap: 'wrap' }}>
            <a href="mailto:harshpatel3001@gmail.com" style={{ color: 'white', textDecoration: 'none', fontWeight: 700, fontSize: '1.25rem' }}>Email</a>
            <a href="https://linkedin.com/in/harshil-p-464a78189" target="_blank" style={{ color: 'white', textDecoration: 'none', fontWeight: 700, fontSize: '1.25rem' }}>LinkedIn</a>
            <a href="https://github.com/harshilp0210" target="_blank" style={{ color: 'white', textDecoration: 'none', fontWeight: 700, fontSize: '1.25rem' }}>GitHub</a>
          </div>
          <p style={{ marginTop: '6rem', opacity: 0.4, fontSize: '0.8rem', letterSpacing: '0.1em' }}>HARSHIL PATEL | ENGINEERING LEADER | 2026</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
