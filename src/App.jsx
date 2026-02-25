import React from 'react';

const experience = [
  {
    company: "JD Gurus Inc",
    role: "Lead DevOps & Cloud Infrastructure Engineer / Engineering Team Lead",
    location: "Niles, IL",
    period: "June 2024 – Present",
    points: [
      "Led engineering team delivering cloud-native infrastructure for 2,500+ POS installations across 25+ states.",
      "Architected and deployed containerized microservices on AWS and Azure using Docker and Kubernetes, achieving 99.9% uptime.",
      "Implemented Infrastructure-as-Code (Terraform, Ansible) to automate provisioning, reducing deployment time by 60%.",
      "Built robust CI/CD pipelines with GitLab and GitHub Actions with automated testing gates.",
      "Developed automated data processing pipelines in Python reducing manual effort by 40%.",
      "Implemented cloud monitoring dashboards using CloudWatch and Splunk, reducing MTTR by 45%."
    ]
  },
  {
    company: "Oronext / OpenRize",
    role: "Founder & Engineering Manager – Cloud & Platform Engineering",
    location: "Remote",
    period: "Jan 2024 – Present",
    points: [
      "Founded and led an engineering organization delivering cloud-based SaaS platforms, managing cross-functional teams.",
      "Architected distributed microservices (Next.js, Python Flask, Node.js, PostgreSQL) on AWS with auto-scaling.",
      "Established reliability engineering practices, built on-call rotation processes, and proactive monitoring (Datadog).",
      "Developed a SaaS Review Management platform using Google APIs and Python automation.",
      "Drove DevOps culture by introducing GitOps workflows and automated security scanning."
    ]
  },
  {
    company: "Country Financial",
    role: "Software Developer 2 – DevOps & Cloud Migration",
    location: "Bloomington, IL",
    period: "July 2023 – June 2024",
    points: [
      "Spearheaded GitLab cloud migration for 50+ legacy applications, improving deployment frequency by 45%.",
      "Led Emblem XE platform upgrade with zero-downtime deployment and seamless database migration.",
      "Maintained 99.5% system uptime through automated monitoring and rapid issue resolution protocols.",
      "Reduced issue resolution time by 30% through systematic debugging and performance profiling."
    ]
  },
  {
    company: "Illinois Institute of Technology",
    role: "Software Developer – Cloud & Backend Engineering",
    location: "Chicago, IL",
    period: "Jan 2023 – July 2023",
    points: [
      "Implemented full SDLC using Agile methodologies: design, development, and automated testing.",
      "Configured Maven and Gradle for build automation; deployed to Tomcat/JBoss application servers.",
      "Developed web applications in Java (JSP, JSTL) with MVC architecture and SOLID principles."
    ]
  },
  {
    company: "Americaneagle.com",
    role: "Web Application Developer",
    location: "Des Plaines, IL",
    period: "Jan 2022 – Dec 2022",
    points: [
      "Built scalable web applications using Java (Liferay), React.js, and Node.js applying OOP design patterns.",
      "Managed source code with TFS; coordinated releases and maintained deployment pipelines.",
      "Achieved Liferay Java Backend Developer certification; implemented Service-Oriented Architecture (SOA)."
    ]
  }
];

const projects = [
  {
    title: "Foodies Choice POS",
    description: "Cloud-Native restaurant platform with Kubernetes microservices and 99.9% uptime SLA.",
    link: "https://github.com/harshilp0210/FoodiesChoicePOS",
    tags: ["Next.js", "Kubernetes", "Supabase", "Node.js"]
  },
  {
    title: "Consulting App (SaaS)",
    description: "Multi-tenant SaaS platform with Python automation, Google APIs, and CI/CD-driven deployments.",
    link: "https://github.com/harshilp0210/ConsultingApp",
    tags: ["Python", "Google APIs", "Next.js", "CI/CD"]
  },
  {
    title: "OpenRize Agency Platform",
    description: "Corporate engineering platform showcasing AI/ML services with fully automated IaC (Terraform) provisioning on AWS.",
    link: "https://github.com/harshilp0210/openrize",
    tags: ["Terraform", "AWS", "Next.js", "AI/ML"]
  },
  {
    title: "Vaper",
    description: "E-commerce platform specialized in vaporizing products, focusing on performance and user experience.",
    link: "https://github.com/harshilamericaneagle-maker/vaper",
    tags: ["React", "Vite", "E-commerce"]
  },
  {
    title: "PleasureNest",
    description: "Bold and striking design overhaul for an inclusive adult lifestyle brand.",
    link: "https://github.com/openrize/PleasureNest",
    tags: ["React", "Vite", "UI/UX"]
  },
  {
    title: "CocoaJoy",
    description: "Artisan chocolate shop website with e-commerce features and premium aesthetic.",
    link: "https://github.com/openrize/cocoajoy",
    tags: ["HTML", "CSS", "JS", "E-commerce"]
  },
  {
    title: "PlayJoyToys",
    description: "Digital storefront for educational and creative toys with full product catalog.",
    link: "https://github.com/openrize/playjoytoys",
    tags: ["HTML", "CSS", "JS", "Liquid"]
  },
  {
    title: "EagleCrest",
    description: "Real estate and property management showcase platform built with modern web tech.",
    link: "https://github.com/openrize/eaglecrest",
    tags: ["Next.js", "Prisma", "Tailwind"]
  },
  {
    title: "Foodies Choice WEB",
    description: "Customer-facing web interface for the Foodies Choice ecosystem, enabling seamless ordering.",
    link: "https://github.com/harshilp0210/FoodiesChoiceWEB",
    tags: ["Next.js", "Tailwind", "API"]
  }
];

const skillCategories = [
  { name: "Languages", skills: ["Python", "Java", "SQL", "JavaScript/TypeScript", "Go (Golang)", "Bash", "C#", "Ruby", "C++"] },
  { name: "Cloud Platforms", skills: ["AWS (EKS, Lambda, RDS, S3)", "Microsoft Azure", "Google Cloud Platform (GCP)"] },
  { name: "DevOps & CI/CD", skills: ["Docker", "Kubernetes", "Terraform", "Ansible", "Jenkins", "GitLab CI/CD", "GitHub Actions", "Vercel"] },
  { name: "Monitoring & SRE", skills: ["Splunk", "CloudWatch", "Datadog", "Prometheus", "Grafana", "Incident Management"] },
  { name: "Databases", skills: ["PostgreSQL", "SQL Server", "MySQL", "MongoDB", "Firebase"] },
  { name: "Leadership", skills: ["Team & Chapter Leadership", "Agile/Scrum", "Technical Mentoring", "Project Management"] }
];

function App() {
  return (
    <div className="portfolio">
      <nav>
        <div className="container nav-content">
          <h2 style={{ fontSize: '1.5rem' }}>
            <span className="text-gradient">Harshil</span> Patel
          </h2>
          <div className="nav-links">
            <a href="#about">About</a>
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </nav>

      <header className="section container" style={{ minHeight: '80vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', textAlign: 'center' }}>
        <p className="pill" style={{ marginBottom: '1.5rem', alignSelf: 'center' }}>Senior Manager | DevOps | Cloud Infrastructure</p>
        <h1 style={{ fontSize: '4rem', lineHeight: '1.1', marginBottom: '1.5rem' }}>
          Architecting <span className="text-gradient">Reliable</span> <br />
          Cloud Infrastructure.
        </h1>
        <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', maxWidth: '800px', margin: '0 auto 2.5rem' }}>
          Engineering leader with 6+ years of experience in people management, reliability engineering, and large-scale cloud-native architecture on AWS and Azure.
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <a href="#projects" className="btn btn-primary">View Projects</a>
          <a href="#contact" className="btn btn-outline">Contact Me</a>
        </div>
      </header>

      <section id="about" className="section container">
        <div className="card" style={{ padding: '48px', textAlign: 'center' }}>
          <h2 className="section-title">Professional Summary</h2>
          <p style={{ fontSize: '1.125rem', color: 'var(--text-secondary)', maxWidth: '900px', margin: '0 auto' }}>
            Results-driven engineering leader with proven track record leading cross-functional teams delivering distributed microservices, full-stack platforms, and automated cloud infrastructure. Skilled in driving incident management, CI/CD adoption, and on-call operations while mentoring engineers and fostering a culture of technical excellence.
          </p>
        </div>
      </section>

      <section id="experience" className="section container">
        <h2 className="section-title">Work Experience</h2>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          {experience.map((exp, index) => (
            <div key={index} className="timeline-item">
              <h3 style={{ fontSize: '1.25rem', color: 'var(--text-primary)' }}>{exp.role}</h3>
              <p style={{ fontWeight: '600', color: 'var(--accent-color)', marginBottom: '0.25rem' }}>{exp.company} • {exp.period}</p>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '1rem', fontStyle: 'italic' }}>{exp.location}</p>
              <ul style={{ paddingLeft: '1.25rem', color: 'var(--text-secondary)', fontSize: '1rem' }}>
                {exp.points.map((point, i) => (
                  <li key={i} style={{ marginBottom: '0.5rem' }}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section id="skills" className="section container" style={{ background: '#f1f5f9', borderRadius: '24px' }}>
        <h2 className="section-title">Technical Expertise</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
          {skillCategories.map((cat, index) => (
            <div key={index} className="card">
              <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem', color: 'var(--accent-color)' }}>{cat.name}</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {cat.skills.map((skill, i) => (
                  <span key={i} className="pill" style={{ background: 'var(--bg-color)', border: '1px solid var(--border-color)' }}>{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="projects" className="section container">
        <h2 className="section-title">All Projects</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
          {projects.map((project, index) => (
            <div key={index} className="card" style={{ display: 'flex', flexDirection: 'column' }}>
              <h3 style={{ marginBottom: '0.75rem' }}>{project.title}</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '1.5rem', flex: 1 }}>{project.description}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }}>
                {project.tags.map((tag, i) => (
                  <span key={i} className="pill">{tag}</span>
                ))}
              </div>
              <a href={project.link} target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ textAlign: 'center' }}>View Repository</a>
            </div>
          ))}
        </div>
      </section>

      <footer id="contact" className="section" style={{ borderTop: '1px solid var(--border-color)', background: 'white' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 className="section-title">Get in Touch</h2>
          <p style={{ fontSize: '1.25rem', marginBottom: '2rem' }}>
            Let's discuss how I can help lead your next engineering challenge.
          </p>
          <div style={{ display: 'flex', gap: '2rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '3rem' }}>
            <a href="mailto:harshil.work10@gmail.com" style={{ textDecoration: 'none', color: 'var(--text-primary)', fontWeight: '600' }}>
              📧 harshil.work10@gmail.com
            </a>
            <a href="tel:708-501-1770" style={{ textDecoration: 'none', color: 'var(--text-primary)', fontWeight: '600' }}>
              📞 708-501-1770
            </a>
            <a href="https://linkedin.com/in/harshil10" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none', color: 'var(--text-primary)', fontWeight: '600' }}>
              🔗 LinkedIn
            </a>
            <a href="https://github.com/harshilp0210" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none', color: 'var(--text-primary)', fontWeight: '600' }}>
              💻 GitHub
            </a>
          </div>
          <p style={{ opacity: 0.5, fontSize: '0.875rem' }}>
            &copy; {new Date().getFullYear()} Harshil Patel. Built with React & Vite.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
