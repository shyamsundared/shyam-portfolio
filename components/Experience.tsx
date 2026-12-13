import { jobs } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" className="band">
      <div className="wrap">
        <h2>Experience</h2>
        <p className="lede">Software engineering internships in conversational AI and simulation software testing.</p>
        <div className="jobs">
          {jobs.map((j) => (
            <article className="job" key={j.company}>
              <div className="when">
                {j.when}
                <br />
                {j.location}
              </div>
              <div>
                <h3>{j.company}</h3>
                <div className="t">{j.role}</div>
                <ul>
                  {j.points.map((p) => (
                    <li key={p.title}>
                      <b>{p.title}:</b> {p.text}
                    </li>
                  ))}
                </ul>
                {j.numbers && (
                  <div className="nums">
                    {j.numbers.map((n) => (
                      <div key={n.label}>
                        <strong>{n.value}</strong>
                        {n.label}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
