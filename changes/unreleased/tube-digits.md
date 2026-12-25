---
type: added
component: tube-digits
---

TubeDigits: glowing numerals in clear glass tubes, one tube per digit, standing in a dark well inside an ink bezel, for a counter, a score, a frequency or a time. The numerals are fader-ui's own wire-like line drawings (`0`–`9`, `-`) in the pixel orange light with a pale core and a glow that stays inside the glass; a space is an unlit tube, `.` lights the decimal dot of the tube before it and `:` puts two dots between groups. A fine mesh shows behind the numerals on large displays. The consumer passes the formatted value; only the tubes whose numeral changes cross-fade (light-off afterglow out, light-on in), a change during a fade goes straight to the latest numeral, and `fade={false}` or reduced motion change at once. The shared flash guard limits large displays updated fast to three changes a second. The value is exposed once as text (or `valueText`), never live by default; `announce="polite"` speaks a change once it has been steady for a second, at most every five seconds. Sized with `font-size`; numerals run left to right in any direction.
