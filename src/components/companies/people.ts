// The six people behind the resumes, and how each is drawn. All of them are made up.
// n name, s skin, h hair, hc hair colour, c shirt, r tilt of the resume, b beard, g glasses, q what a colleague says, w who says it.
export interface Person { n: string; s: string; h: string; hc: string; c: string; r: number; b?: number; g?: number; q: string; w: string }

export const people: Person[] = [
 { n: "Kavya Rao",s:"#c98d62",h:"long",hc:"#2a1a14",c:"#4f4a42",r:-2,q:"She tells you the bad news on Monday, not on the day it is due.",w:"a project manager who worked with her"},
 { n: "Rohan Das",s:"#a86f47",h:"curly",hc:"#1d1512",c:"#d4a442",r:2,q:"New joiners went to him first, because he never made a question feel small.",w:"a teammate"},
 { n: "Harpreet Gill",s:"#c4895c",h:"turban",hc:"#c0902f",c:"#1b1916",r:-1.5,b:1,q:"He is the one who writes down what we decided, so nobody argues about it later.",w:"a client"},
 { n: "Joseph Mathew",s:"#8f5a38",h:"grey",hc:"#a7a29b",c:"#8c867b",r:-2,g:1,q:"He could have given my mistake to the client. He called it ours and helped me fix it.",w:"someone in his team"},
 { n: "Nisha Verma",s:"#d6a077",h:"bun",hc:"#241713",c:"#d4a442",r:1.5,g:1,q:"On the day our system went down, hers was the calmest voice in the room.",w:"her manager"},
 { n: "Sana Sheikh",s:"#deb08a",h:"bob",hc:"#3b1f16",c:"#37332d",r:2,q:"She asks one more question than everyone else, and it is usually the right one.",w:"a peer"}];

const hairBack: Record<string, (c: string) => string> = {long:c=>`<path d="M72 118c0-52 26-78 58-78s58 26 58 78c0 40 6 74 14 104-30 16-114 16-144 0 8-30 14-64 14-104Z" fill="${c}"/>`,
 bob:c=>`<path d="M70 122c0-54 26-82 60-82s60 28 60 82c0 20 2 34 4 48-26 12-102 12-128 0 2-14 4-28 4-48Z" fill="${c}"/>`,
 bun:c=>`<circle cx="130" cy="32" r="24" fill="${c}"/><path d="M80 122c-6-52 18-78 50-78s56 26 50 78Z" fill="${c}"/>`,
 curly:c=>[[84,88,24],[96,62,26],[126,48,28],[158,58,26],[176,86,24],[82,112,15],[178,112,15]].map((a: number[])=>`<circle cx="${a[0]}" cy="${a[1]}" r="${a[2]}" fill="${c}"/>`).join(""),grey:c=>`<path d="M80 124c-8-54 18-82 50-82s58 28 50 82Z" fill="${c}"/>`,turban:()=>""};
const hairFront: Record<string, (c: string) => string> = {long:c=>`<path d="M84 118c2-34 20-50 50-58 22 8 38 24 42 58 8-46-14-74-46-74s-56 26-46 74Z" fill="${c}"/>`,
 bob:c=>`<path d="M84 112c0-20 6-34 14-40 22 10 50 12 74 2 4 12 6 24 4 38 10-40-10-70-46-70s-56 30-46 70Z" fill="${c}"/>`,
 bun:c=>`<path d="M84 116c2-30 22-44 46-48 24 4 44 18 46 48 8-44-14-70-46-70s-54 26-46 70Z" fill="${c}"/>`,
 curly:c=>[[98,76,14],[118,68,15],[140,67,15],[160,76,14]].map((a: number[])=>`<circle cx="${a[0]}" cy="${a[1]}" r="${a[2]}" fill="${c}"/>`).join(""),
 grey:c=>`<path d="M83 116c0-16 4-28 10-34 24 0 48-4 66-16 12 10 18 28 18 50 8-46-14-74-47-74s-55 28-47 74Z" fill="${c}"/>`,
 turban:c=>`<path d="M74 98c-8-46 20-78 56-78s64 32 56 78c-16-16-34-24-56-24s-40 8-56 24Z" fill="${c}"/><path d="M80 84c24-34 62-44 98-24M92 52c22-18 50-22 74-10M130 74c-10-18-8-36 6-54" fill="none" stroke="#00000030" stroke-width="4" stroke-linecap="round"/>`};

export const draw = (p: Person) => `<svg viewBox="0 0 260 400" aria-hidden="true">
${hairBack[p.h](p.hc)}
<path d="M8 420c0-112 30-176 84-192l38 12 38-12c54 16 84 80 84 192Z" fill="${p.c}"/><path d="M168 228c54 16 84 80 84 192h-52c4-80-6-150-32-192Z" fill="#00000024"/>
<path d="M108 164h44v56c0 16-10 26-22 26s-22-10-22-26Z" fill="${p.s}"/><path d="M108 178c14 14 32 14 44 0v16c-14 12-30 12-44 0Z" fill="#00000026"/><path d="m102 222 28 30 28-30 14 8-26 40-16-14-16 14-26-40Z" fill="#fff"/>
<ellipse cx="82" cy="124" rx="9" ry="13" fill="${p.s}"/><ellipse cx="178" cy="124" rx="9" ry="13" fill="${p.s}"/>
<path d="M84 108c0-34 20-50 46-50s46 16 46 50c0 46-18 78-46 78s-46-32-46-78Z" fill="${p.s}"/>
${p.b?`<path d="M84 122c4 14 14 16 24 14 14-6 30-6 44 0 10 2 20 0 24-14 2 44-16 78-46 78s-48-34-46-78Z" fill="#231713"/><path d="M116 150c8 7 20 7 28 0-4 10-24 10-28 0Z" fill="#fff"/>`:`<path d="M114 150c9 9 23 9 32 0" fill="none" stroke="#5a2a1a" stroke-width="4" stroke-linecap="round"/>`}
<path d="M129 118c-4 8-6 14-2 17h7" fill="none" stroke="#00000045" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
<circle cx="110" cy="116" r="4.6" fill="#1b1512"/><circle cx="150" cy="116" r="4.6" fill="#1b1512"/><path d="M101 102c6-5 13-5 18-2M141 100c6-3 13-3 18 2" fill="none" stroke="${p.h=="grey"?"#8b867f":"#1b1512"}" stroke-width="4" stroke-linecap="round"/>
${p.g?`<g fill="#ffffff22" stroke="#1b1916" stroke-width="3.4"><circle cx="110" cy="117" r="14.5"/><circle cx="150" cy="117" r="14.5"/><path d="M125 115c3-3 7-3 10 0" fill="none"/></g>`:""}
${hairFront[p.h](p.hc)}
<g class="cv"><g transform="rotate(${p.r} 130 130)">
<path d="M52 166 6 440M208 166l46 274" stroke="${p.c}" stroke-width="44" stroke-linecap="round"/><path d="M208 166l46 274" stroke="#00000024" stroke-width="44" stroke-linecap="round"/>
<circle cx="56" cy="146" r="20" fill="${p.s}"/><circle cx="204" cy="146" r="20" fill="${p.s}"/>
<path d="M58 40h150v194H58Z" fill="#00000030"/><path d="M54 34h152v194H54Z" fill="#fff"/>
<text x="70" y="62" font-family="Inter,sans-serif" font-weight="700" font-size="16" letter-spacing="-.4" fill="#1b1916">${p.n}</text>
<g fill="#d9d6d0">${[78,90,102,126,138,150,162,186,198,210].map((y,k)=>`<rect x="70" y="${y}" width="${[118,112,74,118,104,116,62,118,96,110][k]}" height="5" rx="2.5"/>`).join("")}</g><g fill="#a9a59e"><rect x="70" y="114" width="46" height="6" rx="3"/><rect x="70" y="174" width="38" height="6" rx="3"/></g>
<g fill="${p.s}" stroke="#00000022" stroke-width="1.5"><rect x="46" y="134" width="27" height="13" rx="6.5"/><rect x="187" y="134" width="27" height="13" rx="6.5"/></g>
</g></g></svg>`;
