import { projects } from "@/lib/data";

export default function Projects() {
  return (
    <section id="projects" className="band alt">
      <div className="wrap">
        <h2>Projects</h2>
        <p className="lede">
          Four builds that cover the stack end to end: an agent that writes and tests code, a real-time game scaled
          across servers, search that understands meaning, and a queue that keeps every job through crashes.
        </p>
        <div className="plist">
          {projects.map((p) => (
            <article className="proj" key={p.name}>
              <div className="hd">
                <div>
                  <h3>{p.name}</h3>
                  <div className="sub">{p.tagline}</div>
                </div>
                <a className="gh" href={p.github} target="_blank" rel="noreferrer">
                  GitHub →
                </a>
              </div>
              <ol className="flow">
                {p.flow.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
              <p>{p.description}</p>
              <ul className="chips">
                {p.stack.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
