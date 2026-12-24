---
type: added
component: input-otp
---

OtpInput: a row of single-character boxes for a one-time code or a PIN, built on Base UI's OTP Field, as compound parts (`OtpInput.Root`, `Input`, `Separator`). Each box is a square of inset glass with a hairline edge, like Input, in three sizes, with its own focus ring and the field's invalid, disabled and read-only states; `OtpInput.Separator` is a short dash between groups. In a field, the label names the group and the first box, and the other boxes are named by their position ("Character 2 of 6"), which `aria-label` translates. `mask` hides the characters.
