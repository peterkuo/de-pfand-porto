# Post & DHL Porto (DE)

An offline size and weight rate finder for domestic shipping in Germany (**DE**) covering Deutsche Post (`Standardbrief`, `Kompaktbrief`, `Großbrief`, `Warensendung / BüWa`, `Maxibrief`) and DHL (`Päckchen S/M`, `Paket 2 / 5 / 10 / 20 / 31.5 kg`).

> **Region Notice (DE):** Designed exclusively for German domestic shipping tariffs (2025/2026 reference). UI is provided in **German (`de`)** and **English (`en`)**. For local orientation only — official Deutsche Post / DHL terms and price lists apply.

- **Public Directory:** [webApps Directory](https://peterkuo.github.io/webApps/)
- **Live App:** https://peterkuo.github.io/de-pfand-porto/

## Features

- Enter **Length × Width × Height (mm)** and **Weight (g)**, or pick common presets (`DIN Lang`, `DIN C5`, `DIN C4`, `Päckchen S`, `Paket 5 kg`).
- Automatically orders `L ≥ B ≥ H` so package orientation never causes false mismatches, while checking Deutsche Post's `L ≥ 1.4 × W` ratio rule for `Standardbrief` and `Kompaktbrief`.
- Filter toggles for **Warensendung (BüWa)** eligibility and **Tracked & insured** DHL Pakete, plus clear reasons why smaller or excluded tiers do not apply.
- Copy or share a rate summary with deep-linked `#l=...&b=...&h=...&w=...` parameters; all settings stay locally in your browser.

## Page views

On the official site, [GoatCounter](https://www.goatcounter.com/help/privacy) counts online page visits under the fixed path `/de-pfand-porto/`. The request uses a fixed title and a random cache buster. It excludes URL parameters, fragments, user input and actions. Local previews, offline launches and downloaded files skip counting.

## Updates and offline use

Browser tabs check for a new release each time you open or reload the page. An installed app keeps a separate copy. Use **? → Check for updates and install** in the installed app to upgrade it.

To keep a version, download its offline HTML before updating using Ctrl+S, ⌘S or **? → Download offline HTML**.

For iPhone and iPad, use Safari’s Share menu and Add to Home Screen. For Android phones and tablets, open Chrome’s menu and choose Install or Add to Home screen.

## Development

Use Node.js 22.15+ or 24+ and Git. Run from the project root.

```sh
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```

## Author and license

I write under the pen name TaiOne, which sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.

[MIT License](LICENSE) · [Handoff](docs/HANDOFF.md)
