import { profile } from "@/lib/data";
import HeroArt from "./HeroArt";

export default function Hero() {
  return (
    <header className="band">
      <div className="wrap">
        <div>
          <div className="hi">Hi, I&apos;m</div>
          <h1>{profile.name}</h1>
          <div className="role">{profile.role}</div>
          <p>{profile.intro}</p>
          <div className="btns">
            <a className="btn p" href="#experience">
              See my work
            </a>
            <a className="btn" href={profile.github}>
              GitHub
            </a>
            <a className="btn" href={`mailto:${profile.email}`}>
              Email me
            </a>
          </div>
          <div className="mail">{profile.email}</div>
          <div className="facts">
            {profile.facts.map((f) => (
              <div key={f.label}>
                <strong>{f.value}</strong>
                {f.label}
              </div>
            ))}
          </div>
        </div>
        <div className="art">
          <HeroArt />
        </div>
      </div>
    </header>
  );
}
