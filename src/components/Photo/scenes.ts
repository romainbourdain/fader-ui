/*
 * Pictures drawn for the Photo stories and tests as inline SVG (our own work, MIT; ATTRIBUTION.md). Inline
 * data URLs load without a request, so the stories are deterministic. Each has a width and a height, so the
 * browser reports its size like a photograph's.
 */
const svg = (width: number, height: number, body: string) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">${body}</svg>`,
  )}`;

/** Hills at dusk under a low sun, with a lake in front. Landscape, 4 : 3. */
export const hills = svg(
  400,
  300,
  '<linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4b27a"/><stop offset="0.6" stop-color="#f7d9a8"/><stop offset="1" stop-color="#fbe9c8"/></linearGradient>' +
    '<rect width="400" height="300" fill="url(#s)"/>' +
    '<circle cx="268" cy="150" r="34" fill="#fff4d8"/>' +
    '<path d="M0 180 Q70 120 150 165 T300 150 T400 160 V300 H0z" fill="#8e9f86"/>' +
    '<path d="M0 205 Q90 160 190 200 T400 190 V300 H0z" fill="#5f7a68"/>' +
    '<rect y="228" width="400" height="72" fill="#7fa6b0"/>' +
    '<path d="M40 246h90M180 262h120M60 280h70M250 244h80" stroke="#c9e0e2" stroke-width="3" stroke-linecap="round"/>',
);

/** A person on a two-tone ground, head and shoulders. Portrait, 3 : 4. */
export const portrait = svg(
  300,
  400,
  '<linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9c7e6"/><stop offset="1" stop-color="#7b8fc2"/></linearGradient>' +
    '<rect width="300" height="400" fill="url(#g)"/>' +
    '<path d="M40 400c8-80 52-118 110-118s102 38 110 118z" fill="#c45a3c"/>' +
    '<rect x="128" y="226" width="44" height="60" rx="18" fill="#d9a77f"/>' +
    '<ellipse cx="150" cy="170" rx="62" ry="72" fill="#e2b48c"/>' +
    '<path d="M86 170c-6-62 26-100 64-100s70 38 64 100c-10-34-32-52-64-52s-54 18-64 52z" fill="#2c2420"/>' +
    '<circle cx="127" cy="176" r="6" fill="#2c2420"/><circle cx="173" cy="176" r="6" fill="#2c2420"/>' +
    '<path d="M134 212q16 12 32 0" stroke="#8a4a36" stroke-width="5" fill="none" stroke-linecap="round"/>',
);

/** A cup of tea on a table by a window. Square. */
export const tea = svg(
  360,
  360,
  '<rect width="360" height="360" fill="#e9dcc6"/>' +
    '<rect x="196" y="28" width="136" height="150" rx="6" fill="#bcd7dc"/>' +
    '<path d="M264 28v150M196 103h136" stroke="#e9dcc6" stroke-width="8"/>' +
    '<rect y="236" width="360" height="124" fill="#a9744f"/>' +
    '<ellipse cx="150" cy="282" rx="96" ry="18" fill="#8a5a3c"/>' +
    '<path d="M86 176h128l-12 96a14 14 0 0 1-14 12h-76a14 14 0 0 1-14-12z" fill="#f3efe6"/>' +
    '<path d="M212 196c34 0 34 52 0 52" stroke="#f3efe6" stroke-width="12" fill="none"/>' +
    '<ellipse cx="150" cy="178" rx="64" ry="10" fill="#9a5b2e"/>' +
    '<path d="M126 150c-10-14 10-22 0-36M156 146c-10-14 10-22 0-36" stroke="#fffaf0" stroke-width="5" fill="none" stroke-linecap="round" opacity="0.8"/>',
);

/** A city skyline at night with lit windows and a moon. Landscape, 4 : 3. */
export const night = svg(
  400,
  300,
  '<linearGradient id="n" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#141a36"/><stop offset="1" stop-color="#3a3768"/></linearGradient>' +
    '<rect width="400" height="300" fill="url(#n)"/>' +
    '<circle cx="320" cy="64" r="26" fill="#f6efd2"/><circle cx="332" cy="56" r="24" fill="#1a2040"/>' +
    '<path d="M0 300V190h40v-40h36v60h30V120h44v70h24v-50h40v80h28V160h38v40h30v-60h90v160z" fill="#0e1024"/>' +
    '<path d="M116 136h8v8h-8zM132 152h8v8h-8zM116 168h8v8h-8zM190 156h8v8h-8zM206 172h8v8h-8zM290 176h8v8h-8zM306 192h8v8h-8zM52 170h8v8h-8zM346 158h8v8h-8z" fill="#ffd77a"/>',
);

/** A data URL that is not a valid image: it fails at once, without a request. */
export const broken = 'data:image/png;base64,AAAA';
