import { education, skills } from "@/lib/data";

export default function EducationSkills() {
  return (
    <section className="band">
      <div className="wrap two">
        <div id="education">
          <h2>Education</h2>
          <div className="edu">
            {education.map((e) => (
              <div key={e.school}>
                <h3>{e.school}</h3>
                <p>{e.detail}</p>
              </div>
            ))}
          </div>
        </div>
        <div id="skills">
          <h2>Skills</h2>
          <dl className="skills">
            {skills.map(([group, list]) => (
              <div key={group}>
                <dt>{group}</dt>
                <dd>{list}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
