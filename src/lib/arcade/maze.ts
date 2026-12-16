// FriendlyTeaching.cl — Maze generation + runtime state for the arcade.
//
// Grid representation: every cell is a `Cell` with four walls. The
// generator is a recursive-backtracker (DFS), which gives a perfect
// maze (exactly one path between any two cells) and reads well
// visually — long corridors, clear dead ends. For the arcade we want
// the player to have a navigable space, not a pathological snake, so
// after generation we knock down ~10% of the remaining inner walls to
// open loops. This also lets skeletons have alternative routes so
// the player can actually escape them.
//
// Cat position: centre of the grid.
// Answer tiles: the four corners.
// Skeletons: placed at random non-corner, non-centre cells and patrol
//            via random walks (not pathfinding — we don't want them
//            to be unbeatable).

import type { ArcadeDifficulty } from '@/types/arcade';
import { ARCADE_GRID } from '@/types/arcade';

export interface Cell {
  walls: { top: boolean; right: boolean; bottom: boolean; left: boolean };
  visited: boolean;
}

export interface Pos { x: number; y: number }

/** Skeletons carry a `prev` pointer so skeletonStep can avoid
 *  back-and-forth oscillation — the main complaint teacher had with
 *  v1 ("repetitive pattern that constantly blocks answers"). */
export interface Skeleton extends Pos { prev?: Pos }

export interface Maze {
  cols: number;
  rows: number;
  cells: Cell[][];      // cells[y][x]
  cat: Pos;
  skeletons: Skeleton[];
  answerTiles: { pos: Pos; optionIdx: 0 | 1 | 2 | 3 }[];
}

function createEmpty(cols: number, rows: number): Cell[][] {
  const g: Cell[][] = [];
  for (let y = 0; y < rows; y++) {
    const row: Cell[] = [];
    for (let x = 0; x < cols; x++) {
      row.push({
        walls: { top: true, right: true, bottom: true, left: true },
        visited: false,
      });
    }
    g.push(row);
  }
  return g;
}

function neighbours(x: number, y: number, cols: number, rows: number): { pos: Pos; dir: 'top' | 'right' | 'bottom' | 'left' }[] {
  const out: { pos: Pos; dir: 'top' | 'right' | 'bottom' | 'left' }[] = [];
  if (y > 0)        out.push({ pos: { x,     y: y - 1 }, dir: 'top' });
  if (x < cols - 1) out.push({ pos: { x: x + 1, y     }, dir: 'right' });
  if (y < rows - 1) out.push({ pos: { x,     y: y + 1 }, dir: 'bottom' });
  if (x > 0)        out.push({ pos: { x: x - 1, y     }, dir: 'left' });
  return out;
}

function opposite(d: 'top' | 'right' | 'bottom' | 'left'): 'top' | 'right' | 'bottom' | 'left' {
  return d === 'top' ? 'bottom' : d === 'bottom' ? 'top' : d === 'left' ? 'right' : 'left';
}

/** Recursive-backtracker — iterative with an explicit stack to avoid
 *  JS call-stack limits on 13×10 grids. */
function carve(cells: Cell[][], cols: number, rows: number): void {
  const stack: Pos[] = [{ x: 0, y: 0 }];
  cells[0][0].visited = true;
  while (stack.length) {
    const cur = stack[stack.length - 1];
    const options = neighbours(cur.x, cur.y, cols, rows).filter(({ pos }) => !cells[pos.y][pos.x].visited);
    if (!options.length) { stack.pop(); continue; }
    const { pos: next, dir } = options[Math.floor(Math.random() * options.length)];
    cells[cur.y][cur.x].walls[dir] = false;
    cells[next.y][next.x].walls[opposite(dir)] = false;
    cells[next.y][next.x].visited = true;
    stack.push(next);
  }
}

/** Knock down ~10% of remaining inner walls to create loops. */
function openLoops(cells: Cell[][], cols: number, rows: number): void {
  const target = Math.floor(cols * rows * 0.1);
  for (let i = 0; i < target; i++) {
    const x = Math.floor(Math.random() * cols);
    const y = Math.floor(Math.random() * rows);
    const dirs: ('top' | 'right' | 'bottom' | 'left')[] = ['top', 'right', 'bottom', 'left'];
    const dir = dirs[Math.floor(Math.random() * 4)];
    const cell = cells[y][x];
    if (!cell.walls[dir]) continue;
    // Can't knock down an outer wall
    if (dir === 'top'    && y === 0)        continue;
    if (dir === 'right'  && x === cols - 1) continue;
    if (dir === 'bottom' && y === rows - 1) continue;
    if (dir === 'left'   && x === 0)        continue;
    cell.walls[dir] = false;
    const nx = x + (dir === 'right' ? 1 : dir === 'left' ? -1 : 0);
    const ny = y + (dir === 'bottom' ? 1 : dir === 'top' ? -1 : 0);
    cells[ny][nx].walls[opposite(dir)] = false;
  }
}

export function generateMaze(difficulty: ArcadeDifficulty): Maze {
  const { cols, rows, skeletons: nSkeletons } = ARCADE_GRID[difficulty];
  const cells = createEmpty(cols, rows);
  carve(cells, cols, rows);
  openLoops(cells, cols, rows);

  const cat = { x: Math.floor(cols / 2), y: Math.floor(rows / 2) };
  const corners: Pos[] = [
    { x: 0, y: 0 },
    { x: cols - 1, y: 0 },
    { x: 0, y: rows - 1 },
    { x: cols - 1, y: rows - 1 },
  ];
  const answerTiles = corners.map((pos, i) => ({ pos, optionIdx: i as 0 | 1 | 2 | 3 }));

  // Place skeletons so they don't clump (min 3-cell Manhattan apart),
  // don't camp corner answer tiles (min 3 from any corner), and spawn
  // at least 4 from the cat.
  const taken = new Set<string>([key(cat), ...corners.map(key)]);
  const skeletons: Skeleton[] = [];
  let guard = 400;
  while (skeletons.length < nSkeletons && guard-- > 0) {
    const sx = Math.floor(Math.random() * cols);
    const sy = Math.floor(Math.random() * rows);
    const k = key({ x: sx, y: sy });
    if (taken.has(k)) continue;
    if (manhattan(sx, sy, cat.x, cat.y) < 4) continue;
    if (corners.some((c) => manhattan(sx, sy, c.x, c.y) < 3)) continue;
    if (skeletons.some((s) => manhattan(sx, sy, s.x, s.y) < 3)) continue;
    skeletons.push({ x: sx, y: sy });
    taken.add(k);
  }

  return { cols, rows, cells, cat, skeletons, answerTiles };
}

const key = (p: Pos) => `${p.x},${p.y}`;
const manhattan = (ax: number, ay: number, bx: number, by: number) => Math.abs(ax - bx) + Math.abs(ay - by);

export function canMove(maze: Maze, from: Pos, dir: 'top' | 'right' | 'bottom' | 'left'): boolean {
  return !maze.cells[from.y][from.x].walls[dir];
}

export function moved(from: Pos, dir: 'top' | 'right' | 'bottom' | 'left'): Pos {
  if (dir === 'top')    return { x: from.x,     y: from.y - 1 };
  if (dir === 'bottom') return { x: from.x,     y: from.y + 1 };
  if (dir === 'left')   return { x: from.x - 1, y: from.y };
  return { x: from.x + 1, y: from.y };
}

/** Skeleton patrol step. Three-tier filter so skeletons feel
 *  purposeful, not random, and never camp an answer tile:
 *    1. Never step ONTO an answer tile (tile cell stays safe).
 *    2. Never step back onto the cell we just came from, so they
 *       actually explore corridors instead of oscillating in a
 *       two-cell loop.
 *    3. If (1)+(2) leaves nothing, relax (2); if still nothing,
 *       relax (1) too and just take any open direction. If truly
 *       walled in, stay. */
export function skeletonStep(maze: Maze, sk: Skeleton): Skeleton {
  const dirs: ('top' | 'right' | 'bottom' | 'left')[] = ['top', 'right', 'bottom', 'left'];
  const open = dirs.filter((d) => canMove(maze, sk, d));
  if (!open.length) return { x: sk.x, y: sk.y, prev: sk.prev };

  const answerSet = new Set(maze.answerTiles.map((t) => key(t.pos)));
  const scored = open.map((d) => {
    const n = moved(sk, d);
    return {
      next: n,
      ontoAnswer: answerSet.has(key(n)),
      backtrack: !!sk.prev && sk.prev.x === n.x && sk.prev.y === n.y,
    };
  });

  let pool = scored.filter((s) => !s.ontoAnswer && !s.backtrack);
  if (!pool.length) pool = scored.filter((s) => !s.ontoAnswer);
  if (!pool.length) pool = scored;

  const pick = pool[Math.floor(Math.random() * pool.length)];
  return { x: pick.next.x, y: pick.next.y, prev: { x: sk.x, y: sk.y } };
}

/** Collision check — did any skeleton end up on the cat, or did the
 *  cat walk onto a skeleton? */
export function catTouchesSkeleton(cat: Pos, skeletons: Skeleton[]): boolean {
  return skeletons.some((s) => s.x === cat.x && s.y === cat.y);
}

export function catOnAnswerTile(cat: Pos, tiles: { pos: Pos; optionIdx: 0 | 1 | 2 | 3 }[]): 0 | 1 | 2 | 3 | null {
  const t = tiles.find((t) => t.pos.x === cat.x && t.pos.y === cat.y);
  return t ? t.optionIdx : null;
}
