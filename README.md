# DXF Laser-Cutting & Sheet-Metal Preflight Test Kit

A zero-dependency, MIT-licensed synthetic ASCII `.DXF` fixture generator and shop-floor DFM checklist for testing **2D laser/waterjet/plasma CAM quoting pipelines** against `$INSUNITS=0` unit mismatches, multilingual vendor layers, and micro-open kerf contours.

## What's Inside (`node generate-dxf-fixtures.mjs`)

| Fixture | Simulated Shop-Floor Defect | Expected Laser / CAM Preflight Result |
| :--- | :--- | :--- |
| `01-clean-metric-closed.dxf` | `$INSUNITS = 4` (`mm`), closed outer contour + 2 mounting holes on `CUT` | Ready to nest (`160.0 × 100.0 mm`, `3` pierces) |
| `02-unitless-imperial-german-layers.dxf` | `$INSUNITS = 0` (`Unitless`, actually `6.50" × 4.00"`), mixed `EBENE_AUSSENKONTUR`, `GRAVUR_9948`, `BIEGELINIE`, `0_RAHMEN_DIM` | **WARN**: Needs `25.4×` inch-to-mm scale + `cut \| mark \| ignore` layer separation |
| `03-micro-open-contour-gap.dxf` | Outer contour has a `0.08 mm` spline-export endpoint gap | **WARN**: Open loop unless healed with `0.10 mm` gap tolerance |

## Quick Start

```bash
node generate-dxf-fixtures.mjs
```

## Critical DXF Quoting Gotchas

1. **`$INSUNITS` Header Code (`70`)**:
   - `4` = Millimeters, `1` = Inches (`× 25.4`), `5` = Centimeters (`× 10`), `6` = Meters (`× 1000`), `0` = **Unitless** (must infer scale from physical part span and standard fastener hole diameters before quoting!).
2. **Layer Semantic Separation (`cut | mark | ignore`)**:
   - Leaving `BORDER` / `RAHMEN` / `DIM` / `BIEGELINIE` (bend lines) mapped as `CUT` inflates laser path length by `2×–4×` and cuts parts in half along press-brake bend lines.
3. **Endpoint Closure (`<= 0.10 mm`)**:
   - Exported `LINE`/`ARC` chains often miss closure by `0.02–0.10 mm`, breaking inside/outside kerf compensation.

## Free Local Browser CAD Viewer & Zero-Geometry DXF Solver

To inspect **STEP, IGES, BREP, STL, 3MF, and 2D DXF** files 100% locally in WebAssembly (`0 vertex coordinates` uploaded)—including automatic unitless DXF scale inference and multilingual layer classification:
- **[CADLocal — Local STEP/IGES/DXF Viewer & Zero-Geometry DXF Solver](https://cadlocal.com/)**

## License

MIT
