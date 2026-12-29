import { INK, WHITE, eyes, smile } from './eyes';

// The six people behind the resumes, and how each is drawn. All of them are made up.
// n name, s skin, h hair, hc hair colour, c shirt, r tilt of the resume, b beard, g glasses, q what a colleague says, w who says it.
export interface Person { n: string; s: string; h: string; hc: string; c: string; r: number; b?: number; g?: number; q: string; w: string }

export const people: Person[] = [
 { n: "Nikita Apte",s:"#c98d62",h:"long",hc:"#2a1a14",c:"#4f4a42",r:-2,q:"She tells you the bad news on Monday, not on the day it is due.",w:"a project manager who worked with her"},
 { n: "Farhan Ali",s:"#a86f47",h:"curly",hc:"#1d1512",c:"#d4a442",r:2,q:"New joiners went to him first, because he never made a question feel small.",w:"a teammate"},
 { n: "Ashwini Gill",s:"#c4895c",h:"turban",hc:"#c0902f",c:"#1b1916",r:-1.5,b:1,q:"He is the one who writes down what we decided, so nobody argues about it later.",w:"a client"},
 { n: "Joseph Andrews",s:"#8f5a38",h:"grey",hc:"#a7a29b",c:"#8c867b",r:-2,g:1,q:"He could have given my mistake to the client. He called it ours and helped me fix it.",w:"someone in his team"},
 { n: "Pallavi Singh",s:"#d6a077",h:"tail",hc:"#241713",c:"#d4a442",r:1.5,q:"On the day our system went down, hers was the calmest voice in the room.",w:"her manager"},
 { n: "Dweta Rao",s:"#deb08a",h:"bob",hc:"#3b1f16",c:"#37332d",r:2,q:"She asks one more question than everyone else, and it is usually the right one.",w:"a peer"}];

// Heads are one circle, 72 across the middle at 130,118. Hair goes behind it, then in front of it.
const hairBack: Record<string, (c: string) => string> = {
  long: (c) => `<path d="M46 116a84 84 0 0 1 168 0v112H46Z" fill="${c}"/>`,
  bob: (c) => `<path d="M44 118a86 86 0 0 1 172 0v52a22 22 0 0 1-22 22H66a22 22 0 0 1-22-22Z" fill="${c}"/>`,
  tail: (c) => `<path d="M176 60c34-26 66-8 66 34 0 38-8 62-26 84-14-16-10-34-8-52 2-24-10-40-32-44Z" fill="${c}"/>`,
  curly: (c) => [[62, 98, 26], [78, 62, 28], [112, 40, 30], [150, 40, 30], [184, 64, 28], [198, 98, 26]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`).join(''),
  grey: () => '',
  turban: () => '',
};
const hairFront: Record<string, (c: string) => string> = {
  long: (c) => `<path d="M58 118a72 72 0 0 1 144 0c-34-6-60-24-72-52-12 28-38 46-72 52Z" fill="${c}"/>`,
  bob: (c) => `<path d="M58 118a72 72 0 0 1 144 0l-8-26H66Z" fill="${c}"/>`,
  tail: (c) => `<path d="M58 118a72 72 0 0 1 144 0c-22-4-68-14-92-48-10 24-28 42-52 48Z" fill="${c}"/>`,
  curly: (c) => [[130, 54, 20], [102, 60, 17], [158, 60, 17], [82, 78, 19], [112, 66, 21], [146, 66, 21], [177, 78, 19]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`).join(''),
  grey: (c) => `<path d="M58 118a72 72 0 0 1 144 0c-6-18-14-28-26-34-32 6-62 2-84-12-18 10-28 24-34 46Z" fill="${c}"/>`,
  turban: (c) => `<path d="M92 92l38-42 38 42c-24-8-52-8-76 0Z" fill="${INK}"/><path d="M50 112C34 46 78 2 130 2s96 44 80 110c-14-22-44-34-80-56-36 22-66 34-80 56Z" fill="${c}"/><path d="M130 56C100 40 76 46 55 77M130 56C106 24 82 22 58 44M130 56c30-16 54-8 75 20M130 56c4-30 22-44 46-38" fill="none" stroke="${INK}" stroke-opacity=".32" stroke-width="5" stroke-linecap="round"/>`,
};

export const draw = (p: Person) => `<svg viewBox="0 0 260 400" aria-hidden="true">
${hairBack[p.h](p.hc)}
<path d="M28 420V286a102 88 0 0 1 204 0v134Z" fill="${p.c}"/>
<circle cx="130" cy="118" r="71" fill="${p.s}"/>
${p.b ? `<path d="M58 118a72 72 0 0 0 144 0c-24 18-48 22-72 22s-48-4-72-22Z" fill="#231713"/>` : ''}
${hairFront[p.h](p.hc)}
${eyes(130, 122, { r: 28, soft: !p.g, sleepy: false })}${smile(130, 159, p.b ? 16 : 18, p.b ? WHITE : INK)}
<g class="cv"><g transform="rotate(${p.r} 130 130)">
<path d="M52 166 6 440M208 166l46 274" stroke="${p.c}" stroke-width="44" stroke-linecap="round"/>
<circle cx="54" cy="146" r="21" fill="${p.s}"/><circle cx="206" cy="146" r="21" fill="${p.s}"/>
<rect x="54" y="34" width="152" height="194" rx="8" fill="${WHITE}" stroke="${INK}" stroke-width="5"/>
<text x="70" y="64" font-family="Inter,sans-serif" font-weight="700" font-size="15.5" letter-spacing="-.45" fill="${INK}">${p.n}</text>
<g fill="#d9d6d0">${[[84, 118], [100, 96], [116, 110], [152, 118], [168, 84], [184, 104], [200, 62]].map(([y, w]) => `<rect x="70" y="${y}" width="${w}" height="8" rx="4"/>`).join('')}</g><rect x="70" y="134" width="46" height="8" rx="4" fill="#a9a59e"/>
<g fill="${p.s}"><rect x="42" y="132" width="32" height="15" rx="7.5"/><rect x="186" y="132" width="32" height="15" rx="7.5"/></g>
</g></g></svg>`;
