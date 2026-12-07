# Rubik's Cube Solver — make.fun bounty

Two-phase Kociemba solver (cubejs 1.3.2, MIT) with a 20,000,000-node
search budget per cube, so it keeps looking for shorter solutions
after the first one instead of stopping at 22 moves like the house
baseline.

Practice set (10 cubes in the kit): mean 667.4 / 1000, score 667388,
about 9 seconds for the whole set. House baseline on the same set:
mean 585.4, score 585405.

Run locally:
  mkdir -p out && MAKEFUN_INPUT_DIR=practice/input MAKEFUN_OUTPUT_DIR=out node main.ts

Note: this is the code only. Submitting it still needs a public
GitHub repository and a make.fun account (Solana keypair for payouts),
which only the owner can create.
