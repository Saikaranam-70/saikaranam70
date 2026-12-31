import Image from "next/image";
import "./globals.css";

const github = "https://github.com/Saikaranam-70";
const linkedin = "https://www.linkedin.com/in/saikaranam70/";
const leetcode = "https://leetcode.com/u/saiKaranam70/";

const projects = [
  ["CodeForge", "WebSockets · Redis · Docker", "Pairs can edit code together, run submissions in containers with CPU and memory limits, and request debugging hints.", github + "/CodeForge", "https://code-forge-one-woad.vercel.app/"],
  ["GateKeeper", "ASP.NET Core · PostgreSQL · Redis", "Developers can configure token bucket, sliding window and fixed window rate limits, manage API keys and inspect P95 and P99 latency.", github + "/GateKeeper-API-Gateway-with-Rate-Limiting-Analytics", "https://gatekeeper-hazel.vercel.app/"],
  ["LeetCode City", "React · Three.js", "Each solved problem becomes a building. Explore a 3D skyline grouped by topic and colour-coded by difficulty, with orbit controls and night mode.", "", "https://leetcode-city-nu.vercel.app/"],
  ["Healthcare services", "Angular · .NET · Mobile", "I’m developing web and mobile apps for service discovery, bookings and coordination between people, caregivers and service partners."],
  ["Digital bookstore", "Next.js · Spring Boot · Android · iOS", "Readers can search medical books, check out, organise a personal library and resume reading across the platform."],
  ["Video consultations", "React · TypeScript · Express · PostgreSQL", "Patients can check availability, book appointments, receive reminders and join video consultations from web and mobile apps."],
  ["OneServe", "Node.js · Express · WhatsApp Business API", "Built ordering APIs with JWT authentication, location-based vendor assignment and tracking for food, groceries and medicine.", github + "/startupmvpbackend"],
  ["TrueExperience", "ASP.NET MVC", "Employees can view digital employment certificates and submit corrections for employer approval. Recruiters can verify records by ID."],
  ["Billing management", "Spring Boot · React · SQL", "Built a dashboard for products, customers and invoices with role-based access and automatic tax and total calculations."],
  ["E-commerce platform", "Java · Spring Boot · React", "Connected browsing, carts and checkout to inventory and order management through REST APIs with JWT authentication."],
  ["Red Cross Connect", "Express.js · Web", "Users can find donors by location and blood group, check availability and contact potential donors.", github + "/RedCrossConnectFrontEnd"],
];

const roles = [
  ["Jul 2026 – Present", "Software Developer Trainee", "Bhuma Infotech", "Developed the Amendment of Bye-Laws, Annual Returns and Elections modules for Punjab’s Registrar of Cooperative Societies portal using Angular and ASP.NET Core. Tested end-to-end workflows. I now work on healthcare web and mobile applications."],
  ["Mar – Jul 2026", "Software Developer Intern", "Bhuma Infotech", "Built a Node.js upload service for Amazon S3, Cloudinary and local storage. Implemented PostgreSQL audit logging and contributed to an Angular government sports portal."],
  ["Jan 2025 – Feb 2026", "Freelance Developer", "Self-employed", "Delivered 5+ web projects from requirements to deployment. Integrated payment gateways, third-party APIs and JWT authentication with React, Node.js and MongoDB."],
  ["Jul 2025 – Jan 2026", "Co-Founder & Full Stack Developer", "Kolors Digital Services", "Led technical decisions and coordinated client delivery for web applications using React, Node.js, Spring Boot and REST APIs."],
  ["Nov 2024 – Apr 2025", "Artificial Intelligence Intern", "Pixelwind Technologies", "Prepared datasets in Python and evaluated logistic regression and random forest models for diabetes prediction using scikit-learn."],
];

function cards(items: string[][]) {
  return <div className="grid">{items.map(([title, stack, detail, repo, demo]) =>
    <article key={title}><h3>{title}</h3><small>{stack}</small><p>{detail}</p>
      <div>{repo && <a href={repo}>Source ↗</a>} {demo && <a href={demo}>Live app ↗</a>}</div>
    </article>)}</div>;
}

export default function Home() {
  return <>
    <header><a href="#home" className="logo">SK.</a><nav><a href="#projects">Projects</a><a href="#experience">Experience</a><a href="#skills">Skills</a></nav><a href={linkedin}>LinkedIn ↗</a></header>
    <main id="home">
      <section className="hero">
        <div><small>Software Engineer · Visakhapatnam, India</small>
          <h1>Sai Karanam<span>.</span></h1>
          <p>I build backend services and full-stack applications for government, healthcare and digital publishing. At Bhuma Infotech, I work across web and mobile products.</p>
          <div className="actions"><a className="primary" href="#projects">Explore projects ↓</a><a href={github}>GitHub ↗</a></div>
        </div>
        <div className="portrait"><Image src="/assets/sai-portrait-transparent.png" alt="Sai Karanam" fill sizes="(max-width: 720px) 240px, 360px" loading="eager" /></div>
      </section>
      <aside><a href={leetcode}>300+ LeetCode problems ↗</a><b>B.Tech CSE · 2028</b><b>8.5 CGPA</b></aside>
      <section id="projects"><small>01 / Engineering</small><h2>Selected projects</h2>{cards(projects.slice(0,3))}
        <details><summary>More web and mobile projects (8)</summary>{cards(projects.slice(3))}</details>
      </section>
      <section id="experience"><small>02 / Experience</small><h2>Where I’ve worked</h2>
        {roles.map(([dates,title,company,text])=><div className="row" key={title}><small>{dates}</small><div><h3>{title}</h3><strong>{company}</strong><p>{text}</p></div></div>)}
      </section>
      <section id="skills"><small>03 / Toolkit</small><h2>Technical skills</h2>
        {[
          ["Backend","Java, Spring Boot, C#, ASP.NET Core, Node.js, Express, REST APIs, WebSocket"],
          ["Frontend","React, Next.js, Angular, TypeScript, JavaScript"],
          ["Data & infrastructure","SQL, PostgreSQL, MongoDB, Redis, Docker, Amazon S3, Git"],
          ["Foundations","Data structures, algorithms, object-oriented programming, Python"]
        ].map(([name,list])=><div key={name} className="row"><strong>{name}</strong><div>{list}</div></div>)}
      </section>
      <section><small>04 / Education</small><h2>Computer science & engineering</h2>
        <div className="row"><strong>Aditya University</strong><div>B.Tech · Jul 2025 – May 2028 (expected) · 8.5 CGPA<p>Qualified for Round 2 of Naukri Campus Young Turks 2025 and completed an APSSDC Android development workshop.</p></div></div>
        <div className="row"><strong>Sanketika Polytechnic College</strong><div>Diploma · Sep 2022 – May 2025 · 92.34%</div></div>
      </section>
    </main>
    <footer><h2>Let’s talk engineering.</h2><p>I’m open to backend and full-stack roles on product teams.</p><a href={linkedin}>Contact me on LinkedIn ↗</a> <a href={github}>GitHub ↗</a></footer>
  </>;
}
