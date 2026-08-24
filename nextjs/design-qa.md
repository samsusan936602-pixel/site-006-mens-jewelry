# Design QA

## Comparison targets

- Source visual truth: `C:\Users\app\AppData\Local\Temp\codex-clipboard-e589a100-3bbe-40dd-be01-d824b54a2d6a.png` (payment-method strip, 355 × 47).
- Previous implementation screenshot: `output/playwright/footer-payment-methods-final.png` (1280 × 720 CSS pixels, device scale factor 1).
- Current implementation screenshot: unavailable pending authorization to use Playwright CLI.
- State required: desktop homepage Footer, both with the first-visit Cookie Banner visible and after dismissing it.

## Findings from the previous implementation

- [P2] Payment marks used small credit-card container glyphs at 16px and were difficult to distinguish against the Footer background.
- [P2] The fixed Cookie Banner obscured the payment row during the first-visit state.

## Fixes implemented

- Replaced credit-card glyphs with standard Visa, Mastercard, American Express, PayPal, and Apple Pay brand marks from `react-icons/si`.
- Standardized each mark inside a 40 × 28 pixel token with consistent border, surface, centering, and accessible labels.
- Added measured page-bottom spacing while the Cookie Banner is visible so it cannot cover Footer content, including responsive banner-height changes.
- Preserved the accurate pre-launch label: “Payments at launch”.

## Verification

- `npm run build`: passed on 2026-08-04; all 33 static/dynamic build entries generated. Existing non-blocking lint warnings remain unchanged.
- Browser-rendered desktop and responsive screenshots: pending user authorization for Playwright CLI, as required by the Product Design browser policy.
- Console errors and Cookie Banner interaction: pending the same browser authorization.

## Fidelity surfaces

- **Fonts and typography:** existing Sora/DM Sans system preserved; final browser inspection pending.
- **Spacing and layout rhythm:** code specifies consistent token dimensions and responsive wrapping; rendered inspection pending.
- **Colors and tokens:** existing Argent surface, border, and text tokens used; rendered contrast inspection pending.
- **Image and icon fidelity:** standard icon-library brand marks are used; no handcrafted SVG or text substitutes.
- **Copy and content:** “Payments at launch” remains truthful while payment processing is not connected.

## Implementation checklist

- [x] Replace unclear card glyphs with recognizable brand marks.
- [x] Normalize payment-mark sizing and spacing.
- [x] Prevent Cookie Banner overlap at the document bottom.
- [x] Complete production build with exit code 0.
- [ ] Capture current desktop and responsive browser evidence.
- [ ] Check first-visit and dismissed Cookie Banner states.
- [ ] Confirm browser console state.

final result: blocked
