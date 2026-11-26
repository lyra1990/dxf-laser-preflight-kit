#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const outDir = path.join(import.meta.dirname, 'samples');
fs.mkdirSync(outDir, { recursive: true });

function dxfDoc(insUnits, layers, entities) {
  const layerBlocks = layers.map(([name, color, ltype]) =>
    `0\nLAYER\n2\n${name}\n70\n0\n62\n${color}\n6\n${ltype}`
  ).join('\n');
  return [
    '0\nSECTION\n2\nHEADER',
    `9\n$INSUNITS\n70\n${insUnits}`,
    '0\nENDSEC',
    '0\nSECTION\n2\nTABLES',
    `0\nTABLE\n2\nLAYER\n70\n${layers.length}`,
    layerBlocks,
    '0\nENDTAB\n0\nENDSEC',
    '0\nSECTION\n2\nENTITIES',
    entities.join('\n'),
    '0\nENDSEC\n0\nEOF\n',
  ].join('\n');
}

const line = (layer, x1, y1, x2, y2) =>
  `0\nLINE\n8\n${layer}\n10\n${x1}\n20\n${y1}\n11\n${x2}\n21\n${y2}`;
const circle = (layer, cx, cy, r) =>
  `0\nCIRCLE\n8\n${layer}\n10\n${cx}\n20\n${cy}\n40\n${r}`;

// 01: Clean metric closed bracket (160 x 100 mm)
fs.writeFileSync(path.join(outDir, '01-clean-metric-closed.dxf'), dxfDoc(
  4,
  [['CUT', 7, 'CONTINUOUS']],
  [
    line('CUT', 0, 0, 160, 0),
    line('CUT', 160, 0, 160, 100),
    line('CUT', 160, 100, 0, 100),
    line('CUT', 0, 100, 0, 0),
    circle('CUT', 20, 50, 3.25),
    circle('CUT', 140, 50, 3.25),
  ]
));

// 02: Unitless ($INSUNITS=0) Imperial 6.5" x 4.0" with German/vendor layers
fs.writeFileSync(path.join(outDir, '02-unitless-imperial-german-layers.dxf'), dxfDoc(
  0,
  [
    ['EBENE_AUSSENKONTUR', 7, 'CONTINUOUS'],
    ['GRAVUR_9948', 3, 'CONTINUOUS'],
    ['BIEGELINIE', 1, 'DASHED'],
    ['0_RAHMEN_DIM', 8, 'CONTINUOUS'],
  ],
  [
    line('EBENE_AUSSENKONTUR', 0, 0, 6.5, 0),
    line('EBENE_AUSSENKONTUR', 6.5, 0, 6.5, 4.0),
    line('EBENE_AUSSENKONTUR', 6.5, 4.0, 0, 4.0),
    line('EBENE_AUSSENKONTUR', 0, 4.0, 0, 0),
    circle('EBENE_AUSSENKONTUR', 0.75, 2.0, 0.128),
    circle('EBENE_AUSSENKONTUR', 5.75, 2.0, 0.128),
    line('BIEGELINIE', 3.25, 0, 3.25, 4.0),
    line('GRAVUR_9948', 1.5, 0.5, 2.5, 0.5),
    line('0_RAHMEN_DIM', -1.0, -1.0, 8.5, -1.0),
    line('0_RAHMEN_DIM', 8.5, -1.0, 8.5, 6.0),
  ]
));

// 03: Metric contour with 0.08 mm export gap at (0, 0.08) -> (0, 0)
fs.writeFileSync(path.join(outDir, '03-micro-open-contour-gap.dxf'), dxfDoc(
  4,
  [['OUTER_CUT', 7, 'CONTINUOUS']],
  [
    line('OUTER_CUT', 0, 0, 120, 0),
    line('OUTER_CUT', 120, 0, 120, 80),
    line('OUTER_CUT', 120, 80, 0, 80),
    line('OUTER_CUT', 0, 80, 0, 0.08),
  ]
));

console.log('Generated 3 DXF test fixtures in ./samples/');
