import { profile } from "@/lib/data";

const links = [
  ["#experience", "Experience"],
  ["#projects", "Projects"],
  ["#education", "Education"],
  ["#skills", "Skills"],
  ["#contact", "Contact"],
];

export default function Nav() {
  return (
    <nav>
      <div className="wrap">
        <b>{profile.name}</b>
        <div className="scroll">
          {links.map(([href, label]) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
