---
type: added
component: flip-clock
---

FlipClock: a split-flap display for a short numeric readout (a time, a countdown, a score, a counter): ink flaps with cream digits in a dark well behind a glass front, inside an ink bezel, with static orange lights for `:` and `.`. The consumer passes the formatted value; only the flaps whose digit changes turn, the rightmost first, and a change during a flip hurries it and then flips once to the latest value. The value is exposed once as text (or `valueText`), never live by default; `announce="polite"` speaks a change once it has been steady for a second, at most every five seconds. `flip={false}` and reduced motion change digits at once. Sized with `font-size`; digits run left to right in any direction.
