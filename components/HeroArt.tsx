// Hero illustration: agent chat, generated app, agent terminal and job queue.
export default function HeroArt() {
  return (
<svg aria-hidden="true" viewBox="0 0 560 470" xmlns="http://www.w3.org/2000/svg">
<defs>
<linearGradient id="scr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff"/><stop offset="1" stopColor="#f4f8f7"/></linearGradient>
<linearGradient id="term" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#46535f"/><stop offset="1" stopColor="#3d4a56"/></linearGradient>
<linearGradient id="tok" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff"/><stop offset="1" stopColor="#e6efed"/></linearGradient>
</defs>
{/* embedding cloud, far layer */}
<g opacity=".9" fill="#cfe3df">
<circle cx="470" cy="40" r="5" fill="#cfe3df"/><circle cx="500" cy="62" r="4" fill="#cfe3df"/><circle cx="452" cy="70" r="6" fill="#cfe3df"/><circle cx="520" cy="30" r="3.5" fill="#cfe3df"/><circle cx="488" cy="88" r="4.5" fill="#cfe3df"/><circle cx="535" cy="80" r="3" fill="#cfe3df"/>
<circle cx="30" cy="300" r="4" fill="#cfe3df"/><circle cx="52" cy="322" r="5" fill="#cfe3df"/><circle cx="20" cy="336" r="3" fill="#cfe3df"/>
</g>
<circle cx="476" cy="60" r="34" fill="none" stroke="#a9cdc8" strokeWidth="1.5" strokeDasharray="4 5" opacity=".8"/>
<circle cx="476" cy="60" r="8" fill="#e3a982"/>
{/* browser shadow */}
<rect x="44" y="44" width="420" height="270" rx="16" fill="#3d4a56" opacity=".08"/>
{/* browser */}
<rect x="30" y="30" width="420" height="270" rx="16" fill="url(#scr)"/>
<path d="M46 30h388a16 16 0 0 1 16 16v14H30V46a16 16 0 0 1 16-16z" fill="#e3ebe9"/>
<circle cx="52" cy="45" r="5" fill="#e3a982"/><circle cx="68" cy="45" r="5" fill="#ebd29a"/><circle cx="84" cy="45" r="5" fill="#b3d6d2"/>
<rect x="110" y="38" width="220" height="14" rx="7" fill="#ffffff"/>
{/* chat pane */}
<rect x="30" y="60" width="150" height="240" fill="#f6f9f8"/>
<path d="M30 284h150v0a16 16 0 0 1 0 0H46a16 16 0 0 1-16-16z" fill="#f6f9f8"/>
<line x1="180" y1="60" x2="180" y2="300" stroke="#e3ebe9" strokeWidth="2"/>
<rect x="66" y="76" width="102" height="40" rx="10" fill="#3d4a56"/>
<rect x="76" y="86" width="72" height="6" rx="3" fill="#ffffff"/><rect x="76" y="99" width="50" height="6" rx="3" fill="#b3d6d2"/>
<rect x="42" y="128" width="112" height="54" rx="10" fill="#ffffff" stroke="#e3ebe9"/>
<rect x="52" y="140" width="84" height="6" rx="3" fill="#bcc6cb"/><rect x="52" y="153" width="64" height="6" rx="3" fill="#bcc6cb"/><rect x="52" y="166" width="76" height="6" rx="3" fill="#dde5e7"/>
<rect x="42" y="250" width="126" height="30" rx="15" fill="#ffffff" stroke="#d2dedb"/>
<circle cx="152" cy="265" r="9" fill="#e3a982"/>
<path d="M148 265h8M153 261l3 4-3 4" stroke="#ffffff" strokeWidth="2" fill="none" strokeLinecap="round"/>
{/* generated app preview */}
<rect x="198" y="76" width="236" height="30" rx="8" fill="#3d4a56"/>
<rect x="210" y="87" width="70" height="8" rx="4" fill="#ffffff"/>
<rect x="198" y="118" width="112" height="78" rx="10" fill="#ffffff" stroke="#e3ebe9"/>
<rect x="322" y="118" width="112" height="78" rx="10" fill="#ffffff" stroke="#e3ebe9"/>
<rect x="210" y="132" width="40" height="40" rx="20" fill="#86bdb7"/>
<path d="M219 152l7 7 14-15" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
<rect x="258" y="138" width="40" height="7" rx="3.5" fill="#bcc6cb"/><rect x="258" y="152" width="28" height="7" rx="3.5" fill="#dde5e7"/>
<rect x="334" y="164" width="14" height="22" rx="3" fill="#b3d6d2"/><rect x="354" y="150" width="14" height="36" rx="3" fill="#86bdb7"/><rect x="374" y="140" width="14" height="46" rx="3" fill="#e3a982"/><rect x="394" y="156" width="14" height="30" rx="3" fill="#86bdb7"/>
<rect x="198" y="208" width="236" height="76" rx="10" fill="#ffffff" stroke="#e3ebe9"/>
<rect x="212" y="222" width="140" height="8" rx="4" fill="#bcc6cb"/>
<rect x="212" y="240" width="208" height="10" rx="5" fill="#edf2f1"/><rect x="212" y="240" width="150" height="10" rx="5" fill="#86bdb7"/>
<rect x="212" y="260" width="208" height="10" rx="5" fill="#edf2f1"/><rect x="212" y="260" width="96" height="10" rx="5" fill="#b3d6d2"/>
{/* terminal shadow + terminal */}
<rect x="282" y="234" width="268" height="176" rx="14" fill="#3d4a56" opacity=".1"/>
<rect x="268" y="220" width="268" height="176" rx="14" fill="url(#term)"/>
<path d="M282 220h240a14 14 0 0 1 14 14v1H268v-1a14 14 0 0 1 14-14z" fill="#56636f"/>
<g className="mono" fontSize="12.5">
<text x="284" y="252" fill="#b3d6d2">agent ›</text><text x="342" y="252" fill="#ffffff">write_file App.tsx</text>
<text x="284" y="276" fill="#b3d6d2">agent ›</text><text x="342" y="276" fill="#ffffff">run npm test</text>
<text x="284" y="300" fill="#b3d6d2">agent ›</text><text x="342" y="300" fill="#ffffff">vite build</text>
<text x="284" y="324" fill="#b3d6d2">agent ›</text><text x="342" y="324" fill="#ffffff">playwright check</text>
<text x="284" y="354" fill="#efc6a6">sandbox e2b · ready</text>
</g>
<g fill="#a6d6b9"><circle cx="514" cy="248" r="5"/><circle cx="514" cy="272" r="5"/><circle cx="514" cy="296" r="5"/><circle cx="514" cy="320" r="5"/></g>
<rect x="284" y="368" width="10" height="16" fill="#e3a982"/>
{/* job queue, near layer */}
<rect x="20" y="368" width="232" height="70" rx="35" fill="#3d4a56" opacity=".08" transform="translate(10 10)"/>
<rect x="20" y="368" width="232" height="70" rx="35" fill="#ffffff"/>
<g>
<rect x="38" y="384" width="38" height="38" rx="9" fill="url(#tok)" stroke="#d2dedb"/>
<rect x="84" y="384" width="38" height="38" rx="9" fill="url(#tok)" stroke="#d2dedb"/>
<rect x="130" y="384" width="38" height="38" rx="9" fill="#86bdb7"/>
<rect x="176" y="384" width="38" height="38" rx="9" fill="#e3a982"/>
<path d="M140 403l6 6 12-12" stroke="#fff" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
<path d="M186 396l18 14M204 396l-18 14" stroke="#fff" strokeWidth="3.5" strokeLinecap="round"/>
<path d="M222 403h14m-5-5 5 5-5 5" stroke="var(--soft)" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
</g>
<text x="36" y="460" className="sans" fontSize="13" fontWeight="600" fill="var(--soft)">lease → retry with jitter → dead-letter</text>
</svg>
  );
}
