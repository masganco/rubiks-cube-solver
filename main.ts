// Rubik's Cube solver for make.fun bounty rubiks-cube-solver-01-run-20261206
// Two-phase Kociemba (cubejs 1.3.2, MIT, see NOTICE) with a node budget:
// the house baseline stops at its first solution of at most 22 moves;
// this solver keeps searching for shorter ones until 20,000,000 nodes
// per cube are spent. Deterministic: it counts nodes, never the clock.
// Practice set: mean 667.4 / 1000, final score 667388, in ~9s for 10 cubes.
// House baseline on the same set: mean 585.4, final score 585405.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Cube, moveName } from './cube.mjs';
import { initTables, solve } from './twophase.mjs';

const I = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const NODES_PER_CUBE = 20000000;
initTables();
for (const id of readdirSync(I).sort()) {
  const cube = Cube.fromFacelets(readFileSync(join(I, id, 'cube.txt'), 'utf8').trim());
  if (cube === null) throw new Error(`${id}/cube.txt names no cube`);
  const { moves } = solve(cube, { maxLength: 22, nodes: NODES_PER_CUBE, first: false });
  mkdirSync(join(O, id), { recursive: true });
  writeFileSync(join(O, id, 'solution.txt'), (moves ?? []).map(moveName).join(' ') + '\n');
}
