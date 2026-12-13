import { profile } from "@/lib/data";
import CopyEmail from "./CopyEmail";

export default function Contact() {
  return (
    <footer id="contact" className="band">
      <div className="wrap">
        <div>
          <h2>Let&apos;s build something.</h2>
          <p>Open to full-stack and AI engineering roles. The quickest way to reach me is email.</p>
          <p className="em">{profile.email}</p>
        </div>
        <div className="btns">
          <CopyEmail email={profile.email} />
          <a className="btn" href={profile.github}>
            GitHub
          </a>
        </div>
      </div>
      <div className="wrap">
        <small className="note">© {new Date().getFullYear()} {profile.name}</small>
      </div>
    </footer>
  );
}
