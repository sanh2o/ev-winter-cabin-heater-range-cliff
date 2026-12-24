# EV Winter Heater Range Cliff

**Question:** Why does an EV lose 35%–45% of its range in −20 °C traffic even when the battery stays warm?

> Compares resistive PTC cabin heater (COP=1.0) vs. heat pump (COP=2.2) energy drain divided by speed across urban vs. highway driving.

Part of the open-calculation Tier 3 series (`#357`, `Energy exotics & grid underbelly`). Parent scaffold: `TeraCanada`.

## Live site (once published)
- GitHub Pages: `https://sanh2o.github.io/ev-winter-cabin-heater-range-cliff/`
- Interactive calculator: `calculator.html`
- Equations, sources & limits: `methods.html`
- Deterministic outputs: `results/RESULTS.md` and `results/results.csv`

## Reproduce locally
```bash
python3 scripts/build_data.py
node --test tests/*.test.mjs
python3 scripts/qa_domain.py
node scripts/results.mjs
```

## What This Calculation Cannot Say
- Heat-pump COP degrades toward 1.0–1.5 below −20 °C without auxiliary PTC assist.

## License
MIT License — see `LICENSE`. Zero LLM calls in the calculation pipeline.
