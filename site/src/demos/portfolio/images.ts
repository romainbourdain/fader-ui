/*
 * Pictures drawn for the portfolio demo, as SVG data URLs. Each is our own drawing (see ATTRIBUTION.md).
 * They are images, not styles: in a real portfolio these would be the URLs of photographs and screenshots.
 */
const svg = (body: string, width = 480, height = 360) =>
  `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">${body}</svg>`)}`;

/** A synthesizer app on a tablet: two waveforms over a grid, and four knobs. */
export const tidewell = svg(
  '<rect width="480" height="360" fill="#0f1a1c"/>' +
    '<path d="M0 60H480M0 120H480M0 180H480M0 240H480M60 0V360M140 0V360M220 0V360M300 0V360M380 0V360" stroke="#1d3236" stroke-width="2"/>' +
    '<path d="M0 150C40 90 80 90 120 150S200 210 240 150S320 90 360 150S440 210 480 150" fill="none" stroke="#6fd0c0" stroke-width="6" stroke-linecap="round"/>' +
    '<path d="M0 170C30 150 50 196 80 170S130 140 160 170S210 200 240 170S290 140 320 170S370 200 400 170S450 140 480 170" fill="none" stroke="#f2a38a" stroke-width="3" stroke-linecap="round" opacity=".85"/>' +
    '<g fill="#22393d" stroke="#3a5a5f" stroke-width="3"><circle cx="100" cy="300" r="26"/><circle cx="190" cy="300" r="26"/><circle cx="280" cy="300" r="26"/><circle cx="370" cy="300" r="26"/></g>' +
    '<g stroke="#e8efe9" stroke-width="4" stroke-linecap="round"><path d="M100 300l-12-16"/><path d="M190 300l6-20"/><path d="M280 300l16-12"/><path d="M370 300l-18-8"/></g>' +
    '<rect x="24" y="22" width="120" height="14" rx="7" fill="#6fd0c0" opacity=".55"/><rect x="380" y="22" width="76" height="14" rx="7" fill="#f2a38a" opacity=".55"/>',
);

/** A railway platform at dusk under a dot-matrix departure sign. */
export const platform = svg(
  '<defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6d7a7"/><stop offset="1" stop-color="#e7a77d"/></linearGradient>' +
    '<pattern id="d" width="10" height="10" patternUnits="userSpaceOnUse"><circle cx="5" cy="5" r="2.4" fill="#3a2a22"/></pattern></defs>' +
    '<rect width="480" height="360" fill="url(#s)"/>' +
    '<circle cx="370" cy="210" r="46" fill="#fbe7c4"/>' +
    '<path d="M0 230h480v130H0z" fill="#5d5049"/><path d="M0 262h480M0 300h480" stroke="#8a776b" stroke-width="4"/>' +
    '<path d="M0 40h480v26H0z" fill="#2f2826"/><path d="M96 66v164M384 66v164" stroke="#2f2826" stroke-width="10"/>' +
    '<rect x="120" y="86" width="240" height="84" rx="10" fill="#171311"/>' +
    '<rect x="130" y="96" width="220" height="64" fill="url(#d)"/>' +
    '<g fill="#ffa24a"><circle cx="145" cy="111" r="3"/><circle cx="155" cy="111" r="3"/><circle cx="165" cy="111" r="3"/><circle cx="185" cy="111" r="3"/><circle cx="195" cy="111" r="3"/><circle cx="205" cy="111" r="3"/><circle cx="215" cy="111" r="3"/><circle cx="235" cy="111" r="3"/><circle cx="245" cy="111" r="3"/><circle cx="255" cy="111" r="3"/><circle cx="275" cy="111" r="3"/><circle cx="285" cy="111" r="3"/><circle cx="295" cy="111" r="3"/><circle cx="305" cy="111" r="3"/><circle cx="315" cy="111" r="3"/><circle cx="325" cy="111" r="3"/>' +
    '<circle cx="145" cy="141" r="3"/><circle cx="155" cy="141" r="3"/><circle cx="175" cy="141" r="3"/><circle cx="185" cy="141" r="3"/><circle cx="195" cy="141" r="3"/><circle cx="205" cy="141" r="3"/><circle cx="225" cy="141" r="3"/><circle cx="235" cy="141" r="3"/><circle cx="295" cy="141" r="3"/><circle cx="305" cy="141" r="3"/><circle cx="315" cy="141" r="3"/><circle cx="325" cy="141" r="3"/><circle cx="335" cy="141" r="3"/></g>' +
    '<path d="M150 230v-40h14v40zM300 230v-52h16v52z" fill="#2f2826"/>',
);

/** A pocket field recorder seen from above, on a workbench. */
export const recorder = svg(
  '<rect width="480" height="360" fill="#d8cdbd"/>' +
    '<path d="M0 300h480v60H0z" fill="#c9bca9"/>' +
    '<rect x="132" y="58" width="216" height="260" rx="30" fill="#b3a48e"/>' +
    '<rect x="132" y="48" width="216" height="260" rx="30" fill="#f1e9db"/>' +
    '<rect x="160" y="76" width="160" height="84" rx="10" fill="#1a2729"/>' +
    '<path d="M174 140v-14M186 140v-30M198 140v-22M210 140v-40M222 140v-26M234 140v-34M246 140v-18M258 140v-28M270 140v-12M282 140v-24M294 140v-16M306 140v-20" stroke="#74d3c3" stroke-width="6" stroke-linecap="round"/>' +
    '<circle cx="196" cy="208" r="26" fill="#3a3531"/><circle cx="284" cy="208" r="26" fill="#3a3531"/>' +
    '<path d="M196 208l-10-18M284 208l14-14" stroke="#f1e9db" stroke-width="4" stroke-linecap="round"/>' +
    '<circle cx="240" cy="264" r="16" fill="#e0533d"/><circle cx="240" cy="264" r="6" fill="#f7b7a8"/>' +
    '<g fill="#cdbfa9"><circle cx="176" cy="262" r="3"/><circle cx="188" cy="262" r="3"/><circle cx="176" cy="274" r="3"/><circle cx="188" cy="274" r="3"/><circle cx="292" cy="262" r="3"/><circle cx="304" cy="262" r="3"/><circle cx="292" cy="274" r="3"/><circle cx="304" cy="274" r="3"/></g>',
);

/** A night-radio app: a crescent moon above a band of frequency bars. */
export const radio = svg(
  '<rect width="480" height="360" fill="#1c1a3a"/>' +
    '<g fill="#f6efd2"><circle cx="60" cy="52" r="2"/><circle cx="140" cy="96" r="1.6"/><circle cx="214" cy="40" r="2.2"/><circle cx="420" cy="120" r="1.6"/><circle cx="300" cy="70" r="1.4"/><circle cx="96" cy="150" r="1.4"/></g>' +
    '<circle cx="356" cy="86" r="38" fill="#f4ecd0"/><circle cx="372" cy="74" r="34" fill="#1c1a3a"/>' +
    '<g fill="#b9a7f0"><rect x="40" y="250" width="16" height="70" rx="8"/><rect x="72" y="220" width="16" height="100" rx="8"/><rect x="104" y="262" width="16" height="58" rx="8"/><rect x="136" y="200" width="16" height="120" rx="8"/><rect x="168" y="236" width="16" height="84" rx="8"/><rect x="200" y="180" width="16" height="140" rx="8"/><rect x="232" y="228" width="16" height="92" rx="8"/><rect x="264" y="256" width="16" height="64" rx="8"/><rect x="296" y="214" width="16" height="106" rx="8"/><rect x="328" y="244" width="16" height="76" rx="8"/><rect x="360" y="266" width="16" height="54" rx="8"/><rect x="392" y="232" width="16" height="88" rx="8"/><rect x="424" y="258" width="16" height="62" rx="8"/></g>' +
    '<rect x="196" y="160" width="24" height="170" rx="4" fill="none" stroke="#ffb36b" stroke-width="3"/>',
);

/** A ferry terminal by the sea: a low sun, a boat and a row of bells. */
export const harbour = svg(
  '<rect width="480" height="360" fill="#f5dcc0"/>' +
    '<circle cx="132" cy="168" r="54" fill="#f6ad63"/>' +
    '<path d="M0 196h480v164H0z" fill="#6fa3b0"/>' +
    '<path d="M0 230q30-10 60 0t60 0 60 0 60 0 60 0 60 0 60 0 60 0M0 270q30-10 60 0t60 0 60 0 60 0 60 0 60 0 60 0 60 0M0 310q30-10 60 0t60 0 60 0 60 0 60 0 60 0 60 0 60 0" fill="none" stroke="#4e8593" stroke-width="4"/>' +
    '<path d="M250 196h150l-18 26H268z" fill="#f2f0ea"/><path d="M286 196v-34h52v34z" fill="#f08b6e"/><path d="M300 162v-22h10v22z" fill="#3b3a3c"/>' +
    '<path d="M330 40h120" stroke="#5b4b42" stroke-width="5"/>' +
    '<g fill="#d39a3a"><path d="M348 42v8a14 14 0 0 0-14 14v14h28v-14a14 14 0 0 0-14-14z"/><path d="M390 42v8a14 14 0 0 0-14 14v20h28v-20a14 14 0 0 0-14-14z"/><path d="M432 42v8a14 14 0 0 0-14 14v10h28v-10a14 14 0 0 0-14-14z"/></g>',
);

/** A music toy for children: four big soft buttons on a table. */
export const loom = svg(
  '<rect width="480" height="360" fill="#efe3d3"/>' +
    '<rect x="70" y="62" width="340" height="240" rx="36" fill="#3b3734"/>' +
    '<rect x="96" y="88" width="134" height="88" rx="22" fill="#7cc6b8"/><rect x="250" y="88" width="134" height="88" rx="22" fill="#f4a28c"/>' +
    '<rect x="96" y="190" width="134" height="88" rx="22" fill="#f59a3c"/><rect x="250" y="190" width="134" height="88" rx="22" fill="#b8a6ec"/>' +
    '<g fill="#fff8ee" opacity=".85"><circle cx="163" cy="132" r="12"/><path d="M305 120l24 12-24 12z"/><rect x="151" y="222" width="24" height="24" rx="4"/><path d="M317 220l14 26h-28z"/></g>',
);

/** A portrait of Juno, the fictional designer: drawn shapes, not a photograph of anyone. */
export const portrait = svg(
  '<rect width="96" height="96" fill="#8fc7bc"/>' +
    '<path d="M22 50c0-22 12-34 26-34s26 12 26 34v20H22z" fill="#3d2f2a"/>' +
    '<circle cx="48" cy="44" r="17" fill="#e9c3a2"/>' +
    '<path d="M30 40c4-12 12-16 18-16s16 4 20 14c-8-2-16-6-20-12-4 8-10 12-18 14z" fill="#3d2f2a"/>' +
    '<path d="M14 96c3-18 16-28 34-28s31 10 34 28z" fill="#f29a72"/>' +
    '<path d="M28 44a20 20 0 0 1 40 0" fill="none" stroke="#2c2b30" stroke-width="5" stroke-linecap="round"/>' +
    '<rect x="22" y="40" width="10" height="16" rx="5" fill="#2c2b30"/><rect x="64" y="40" width="10" height="16" rx="5" fill="#2c2b30"/>',
  96,
  96,
);
