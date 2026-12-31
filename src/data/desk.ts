// The things on the picnic cloth in "Outside of work".
// `wide` and `phone` are [width, left, top]. What each one does when tapped is in src/scenes/desk.js, by name.
export type Thing = {
  name: string
  turn: number
  viewBox: string
  wide: [string, string, string]
  phone: [string, string, string]
  art: string
}

export const desk: Thing[] = [
  {
    name: 'Tea',
    turn: -8,
    viewBox: '0 0 200 200',
    wide: ['clamp(130px,13vw,200px)', '8%', '14%'],
    phone: ['108px', '6%', '10%'],
    art: `<circle cx="100" cy="104" r="96" fill="#7a1c3826"/><circle cx="100" cy="98" r="96" fill="#fffaf2"/><circle cx="100" cy="98" r="78" fill="#f1dfd0"/><path d="M150 70C196 52 206 96 160 112" fill="none" stroke="#e58f7b" stroke-width="15" stroke-linecap="round"/><circle cx="94" cy="98" r="58" fill="#e58f7b"/><circle cx="94" cy="98" r="48" fill="#b5602f"/><circle class="rip" cx="94" cy="98" r="14" fill="none" stroke="#e9a56b" stroke-width="4" opacity="0"/><path d="M60 82A40 40 0 0 1 96 58" stroke="#e9a56b" stroke-width="7" fill="none" stroke-linecap="round"/><g class="mint" fill="#6d9a57"><path d="M96 104C82 88 92 76 110 80C116 96 108 106 96 104Z"/><path d="M98 106C114 100 122 110 116 122C102 124 96 116 98 106Z"/></g><g class="steam" fill="none" stroke="#fffaf2" stroke-width="11" stroke-linecap="round" opacity="0"><path d="M66 74C46 44 86 26 66 -8S84 -48 70 -70"/><path d="M96 64C76 34 116 14 96 -20S114 -64 98 -92"/><path d="M126 74C106 44 146 26 126 -8S144 -48 130 -70"/></g>`,
  },
  {
    name: 'My journal',
    turn: 7,
    viewBox: '0 0 240 300',
    wide: ['clamp(150px,min(16vw,25svh),250px)', '74%', '7%'],
    phone: ['122px', '62%', '8%'],
    art: `<rect x="10" y="12" width="222" height="284" rx="12" fill="#7a1c3826"/><rect x="4" y="4" width="222" height="284" rx="12" fill="#b53a57"/><rect x="12" y="12" width="206" height="268" rx="5" fill="#fffaf0"/><g style="font-family:var(--serif)" font-style="italic" font-weight="600" font-size="31" fill="#7a1c38" text-anchor="middle"><text x="114" y="76">One person can</text><text x="114" y="112">change the world</text><text x="114" y="176">with the help</text><text x="114" y="212">of Allah</text></g><g class="cov"><rect x="4" y="4" width="222" height="284" rx="12" fill="#d9546f"/><rect x="4" y="4" width="30" height="284" rx="10" fill="#b53a57"/><rect x="66" y="50" width="130" height="84" rx="6" fill="#fff3de"/><path d="M86 96C98 70 108 118 120 92S142 76 150 98S170 92 178 84" stroke="#7a1c38" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M184 4H204V318L194 304L184 318Z" fill="#ffc65c"/><path d="M218 4V288" stroke="#3a1720" stroke-width="7"/></g>`,
  },
  {
    name: 'The waves',
    turn: 14,
    viewBox: '0 0 200 190',
    wide: ['clamp(120px,12vw,185px)', '4%', '62%'],
    phone: ['98px', '6%', '57%'],
    art: `<path d="M100 186C34 178 4 116 16 60C40 14 160 14 184 60C196 116 166 178 100 186Z" transform="translate(5 6)" fill="#7a1c3826"/><path d="M100 180C34 172 4 112 16 58C40 12 160 12 184 58C196 112 166 172 100 180Z" fill="#f7bfae"/><path d="M100 176C60 130 46 80 50 34M100 176C84 130 78 70 82 24M100 176C116 130 122 70 118 24M100 176C140 130 154 80 150 34" stroke="#e08e7c" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M76 176H124L118 194H82Z" fill="#e9a493"/>`,
  },
  {
    name: 'Long trails',
    turn: -12,
    viewBox: '0 0 220 190',
    wide: ['clamp(130px,14vw,215px)', '25%', '71%'],
    phone: ['116px', '16%', '78%'],
    art: `<path d="M26 178Q8 178 8 150V60Q8 40 34 40H88Q100 40 104 58C118 100 150 108 190 116Q214 122 212 150V178Z" transform="translate(4 8)" fill="#7a1c3826"/><path d="M14 150V60Q14 34 34 34H88Q100 34 104 52C118 96 150 104 190 112Q210 118 210 150Z" fill="#c98549"/><path d="M8 148H214V166Q214 178 200 178H22Q8 178 8 166Z" fill="#3a1720"/><path d="M14 34H92V60H14Z" fill="#e9b65c"/><path d="M84 74L112 62M92 92L122 78M104 106L134 90" stroke="#fff3de" stroke-width="7" stroke-linecap="round"/>`,
  },
  {
    name: 'Arabic poetry',
    turn: 5,
    viewBox: '0 0 240 180',
    wide: ['clamp(150px,16vw,240px)', '52%', '69%'],
    phone: ['118px', '62%', '76%'],
    art: `<rect x="8" y="10" width="226" height="168" rx="8" fill="#7a1c3826"/><rect x="3" y="3" width="226" height="168" rx="8" fill="#fff8e8"/><rect x="15" y="15" width="202" height="144" rx="5" fill="none" stroke="#e9b65c" stroke-width="3"/><clipPath id="ink"><rect x="15" y="0" width="202" height="180"/></clipPath><path class="loop" d="M178 134C140 146 90 128 58 138C48 142 60 150 70 142" fill="none" stroke="#e9b65c" stroke-width="4" stroke-linecap="round" pathLength="100" stroke-dasharray="100" stroke-dashoffset="100" opacity="0"/><text clip-path="url(#ink)" x="116" y="112" text-anchor="middle" style="font-family:var(--ruqaa)" font-size="74" fill="#7a1c38">شِعر</text>`,
  },
  {
    name: 'Students mentored',
    turn: -6,
    viewBox: '0 0 200 200',
    wide: ['clamp(130px,13vw,200px)', '79%', '60%'],
    phone: ['98px', '64%', '56%'],
    art: `<g transform="translate(100 98)"><g transform="rotate(0) translate(0 -96)"><g class="kid" opacity="0"><path d="M-15 34V8C-15 -4 15 -4 15 8V34Z" fill="#d9546f"/><circle cy="-12" r="11" fill="#c98a63"/></g></g><g transform="rotate(45) translate(0 -96)"><g class="kid" opacity="0"><path d="M-15 34V8C-15 -4 15 -4 15 8V34Z" fill="#5aa0ab"/><circle cy="-12" r="11" fill="#c98a63"/></g></g><g transform="rotate(90) translate(0 -96)"><g class="kid" opacity="0"><path d="M-15 34V8C-15 -4 15 -4 15 8V34Z" fill="#7f9f63"/><circle cy="-12" r="11" fill="#c98a63"/></g></g><g transform="rotate(135) translate(0 -96)"><g class="kid" opacity="0"><path d="M-15 34V8C-15 -4 15 -4 15 8V34Z" fill="#e58f7b"/><circle cy="-12" r="11" fill="#c98a63"/></g></g><g transform="rotate(180) translate(0 -96)"><g class="kid" opacity="0"><path d="M-15 34V8C-15 -4 15 -4 15 8V34Z" fill="#d9546f"/><circle cy="-12" r="11" fill="#c98a63"/></g></g><g transform="rotate(225) translate(0 -96)"><g class="kid" opacity="0"><path d="M-15 34V8C-15 -4 15 -4 15 8V34Z" fill="#5aa0ab"/><circle cy="-12" r="11" fill="#c98a63"/></g></g><g transform="rotate(270) translate(0 -96)"><g class="kid" opacity="0"><path d="M-15 34V8C-15 -4 15 -4 15 8V34Z" fill="#7f9f63"/><circle cy="-12" r="11" fill="#c98a63"/></g></g><g transform="rotate(315) translate(0 -96)"><g class="kid" opacity="0"><path d="M-15 34V8C-15 -4 15 -4 15 8V34Z" fill="#e58f7b"/><circle cy="-12" r="11" fill="#c98a63"/></g></g><g fill="#7a1c3826" transform="translate(4 7)"><circle r="82"/></g><g class="pet" fill="#ffc65c"><circle r="20" cx="68.0" cy="0.0"/><circle r="20" cx="58.9" cy="34.0"/><circle r="20" cx="34.0" cy="58.9"/><circle r="20" cx="-0.0" cy="68.0"/><circle r="20" cx="-34.0" cy="58.9"/><circle r="20" cx="-58.9" cy="34.0"/><circle r="20" cx="-68.0" cy="-0.0"/><circle r="20" cx="-58.9" cy="-34.0"/><circle r="20" cx="-34.0" cy="-58.9"/><circle r="20" cx="0.0" cy="-68.0"/><circle r="20" cx="34.0" cy="-58.9"/><circle r="20" cx="58.9" cy="-34.0"/><circle r="70"/></g><circle r="54" fill="#fff8e8"/><text class="num" text-anchor="middle" y="17" style="font-family:var(--serif)" font-weight="600" font-size="50" fill="#7a1c38">400+</text></g>`,
  },
  {
    name: 'Two Dalhousie awards',
    turn: 9,
    viewBox: '0 0 170 220',
    wide: ['clamp(96px,min(11vw,16svh),170px)', '29%', '8%'],
    phone: ['74px', '34%', '17%'],
    art: `<path d="M52 110L30 214L62 196L84 218L98 118Z" fill="#3f7f8c"/><path d="M118 110L140 214L108 196L86 218L72 118Z" fill="#5aa0ab"/><circle cx="85" cy="76" r="72" fill="#5aa0ab"/><circle cx="85" cy="76" r="56" fill="#fff8e8"/><path class="sp" d="M85 36L97 63L126 66L104 85L111 114L85 99L59 114L66 85L44 66L73 63Z" fill="#ffc65c" opacity="0"/><path class="sp" d="M85 36L97 63L126 66L104 85L111 114L85 99L59 114L66 85L44 66L73 63Z" fill="#d9546f" opacity="0"/><path class="sp" d="M85 36L97 63L126 66L104 85L111 114L85 99L59 114L66 85L44 66L73 63Z" fill="#fffaf2" opacity="0"/><path class="sp" d="M85 36L97 63L126 66L104 85L111 114L85 99L59 114L66 85L44 66L73 63Z" fill="#ffc65c" opacity="0"/><path class="sp" d="M85 36L97 63L126 66L104 85L111 114L85 99L59 114L66 85L44 66L73 63Z" fill="#d9546f" opacity="0"/><path class="sp" d="M85 36L97 63L126 66L104 85L111 114L85 99L59 114L66 85L44 66L73 63Z" fill="#fffaf2" opacity="0"/><path class="sp" d="M85 36L97 63L126 66L104 85L111 114L85 99L59 114L66 85L44 66L73 63Z" fill="#ffc65c" opacity="0"/><path class="star" d="M85 36L97 63L126 66L104 85L111 114L85 99L59 114L66 85L44 66L73 63Z" fill="#ffc65c"/>`,
  },
]
