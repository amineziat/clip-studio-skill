// Episode cast: THE EXPERT WHO SAID NOTHING (expert-nonsense), 2026-12-17.
// Built ONLY from the locked kit: three body sizes (spec.size), the outfit library (outfit_lib dress), hair + hats (head_wear wear),
// face gear (face_gear withFace). No drawing code in this file.
// Era: California 1970. Palette from LOOK_BIBLE.md: walnut, burnt orange, avocado, mustard, teal.
// RED is ONLY the actor's crimson bow tie. The researcher is the one cool teal figure.
// EPISODE RECIPES: library outfits re-ordered from library PARTS only, because the library recipes carry fixed reds (ties, kerchiefs)
// that this film's palette forbids.
import { shade, tint } from '../castkit.mjs';
import { OUTFITS, dress } from '../outfit_lib.mjs';
import { wear } from '../head_wear.mjs';
import { withFace, ACCESSORIES } from '../face_gear.mjs';
export const TITLE = 'The Expert Who Said Nothing: episode cast v1 (library dressed, 1970)';

// ---- palette (LOOK_BIBLE.md)
const CRIMSON = '#c4122f';                                   // THE red: the actor's bow tie, nothing else
const TWEED = '#7a5636', TWEEDD = '#5e402a', TWEEDL = '#a07a52';   // the actor's tweed-brown jacket
const CREAM = '#f1e6cc', WHITE = '#f6f3ea';
const TEAL = '#2f8f95', TEALL = '#5fb3b5', NAVY = '#24344f';      // the researcher: the one cool figure
const WALNUT = '#5b3a24', BROWN = '#6e4a2c', BROWNL = '#8a6240';
const ORANGE = '#c8622a', RUST = '#b4532a', MUSTARD = '#c99a2e', AVOCADO = '#7d8a3a', OLIVE = '#6a6e3a', SAGE = '#93a37a';
const MAROON = '#6e2836', PLUM = '#5a3550', CHARCOAL = '#3c3a40', STEELG = '#6f7378', GOLD = '#c9a13a';
const DARK = '#2e2228';

const R = (base, parts, extra = {}) => ({ ...OUTFITS[base], key: base + '_nonsense', parts, ...extra });

// the actor: tweed jacket (library threePiece, its fine stripe part as the tweed weave), cream shirt, CRIMSON bow tie, white three-point pocket square
const ACTORSUIT = R('threePiece', [['plaid', TWEEDL, TWEEDD, 5], ['lapels', 'a', CREAM, 'bow', CRIMSON], ['buttons', 2, DARK, .66, .84], ['pocket', .52, .36, { c: tint(TWEED, .12), st: CREAM, hankie: WHITE }], ['seams']]);
// the researcher: teal short-sleeve work shirt, navy narrow tie, pens in the pocket
const RESEARCH = R('workShirt', [['buttons', 5, 'b', .3, .95], ['shirtCollar', 'a'], ['tie', NAVY], ['pocket', .45, .34, { c: shade(TEAL, .9), st: NAVY, pens: 1 }]]);
// the complainer: brown three-piece, waistcoat, gold watch chain, mustard tie
const COMPLAIN = R('threePiece', [['vest', shade(BROWN, .85), .02, .3], ['lapels', 'a', CREAM, 'tie', MUSTARD], ['buttons', 3, DARK, .62, .84], ['chain', GOLD, .7, .5], ['pocket', .52, .36, { c: tint(BROWN, .12), st: CREAM }], ['seams']]);
// the principal: rust cardigan over a cream blouse, a gold brooch (library badge), the glasses chain read as the necklace
const PRINCIPAL = R('cardigan', [['vneck', 'b', .44], ['knit', DARK], ['necklace', GOLD, 'circle', GOLD], ['buttons', 4, 'c', .5, .95], ['badge', 'sun', GOLD, -.42, .3, 13], ['pocket', .5, .68, { c: shade(RUST, .9), st: CREAM }], ['hem', shade(RUST, .8), .08]]);
// experts: suits, turtlenecks, cardigans, sport coats
const SUIT = tie => R('suit', [['lapels', 'b', CREAM, 'tie', tie], ['buttons', 2, DARK, .68, .82], ['pocket', .5, .44, { c: tint('#4a4a4a', .2), hankie: CREAM }], ['pocket', -.56, .7, { flap: 1, btn: DARK }]]);
const TURTLE = R('turtleneck', [['turtle', 'b'], ['knit', DARK], ['hem', 'b', .09]]);
const CARDI = R('cardigan', [['vneck', 'b', .44], ['knit', DARK], ['buttons', 4, 'c', .5, .95], ['pocket', .5, .68, {}], ['pocket', -.5, .68, {}], ['hem', 'c', .08]]);
const TEACH = R('teacher', [['knit', DARK], ['vneck', CREAM, .4], ['shirtCollar', CREAM], ['tie', 'c'], ['buttons', 3, 'c', .56, .9], ['pocket', -.52, .72, { pens: 1 }]]);
const BLOUSE = R('blouseBow', [['buttons', 4, 'c', .46, .95], ['bow', 'b', .2, .4], ['hem', 'c', .05]]);
const CHEF = R('chef', [['mandarin', WHITE], ['buttons', 4, DARK, .3, .6, .3], ['kerchief', ORANGE], ['apron', WHITE, false]]);
const PJS = R('pyjamas', [['stripesV', TEALL, 9, .3], ['lapels', 'a', '#ffffff', 'none'], ['buttons', 3, 'c', .62, .92], ['pocket', .46, .4, { st: TEAL }]]);

// the library cat-eye frames are fixed red; RED belongs to the bow tie only, so this film wears the same locked glasses with the frame colour swapped (as the armor film filtered its fedora feather)
const catEye = col => Object.assign(o => ACCESSORIES.catEye(o).map(x => x.replace('#c8322c', col)), { label: 'Cat-eye glasses' });

const base = ({ outfit, outfitPal, ...spec }) => ({ form: 'standard', face: 'standard', views: true, ...spec, dress: S => dress(S, outfit, outfitPal || {}) });
const S = (spec, hair, h = {}, face) => { const s = wear(base(spec), hair, h); return face ? withFace(s, face) : s; };

const SILVER = '#c9c6c0', GREYH = '#a8a49e', DARKH = '#2f2622', BROWNH = '#5a3a26', SANDH = '#b8925a', GINGER = '#b8602e', AUBURN = '#7a3a24', BLONDE = '#d8b46a';

export const CAST = [
  // CHAR_EN_001 THE ACTOR ("DR. FOX"), standard: silver swept-back hair, grey side whiskers, thick square glasses, tweed, CRIMSON bow tie
  S({ name: 'actor', label: 'The Actor (Dr. Fox)', size: 'standard', outfit: ACTORSUIT, outfitPal: { a: TWEED, b: TWEEDD, c: CRIMSON } }, 'slickBack', { col: SILVER }, { beard: 'sideWhiskers', acc: ['squareGlasses'], col: GREYH }),
  // CHAR_EN_002 THE RESEARCHER, thin: dark side part, square glasses, pencil moustache, teal shirt, navy tie
  S({ name: 'researcher', label: 'The Researcher', size: 'thin', outfit: RESEARCH, outfitPal: { a: TEAL, b: NAVY, c: WHITE } }, 'sidePart', { col: DARKH }, { stache: 'pencil', acc: ['squareGlasses'], col: DARKH }),
  // CHAR_EN_003 THE COMPLAINER, fat: bald with grey tufts, full grey beard, pipe, brown three-piece
  S({ name: 'complainer', label: 'The Complainer', size: 'fat', outfit: COMPLAIN, outfitPal: { a: BROWN, b: CREAM, c: MUSTARD } }, 'baldTufts', { col: GREYH }, { beard: 'full', acc: ['pipe'], col: GREYH }),
  // CHAR_EN_004 THE PRINCIPAL, standard: grey beehive (bouffant), cat-eye glasses, rust cardigan, gold necklace and brooch
  S({ name: 'principal', label: 'The Principal', size: 'standard', outfit: PRINCIPAL, outfitPal: { a: RUST, b: CREAM, c: GOLD } }, 'beehive', { col: GREYH }, { acc: [catEye(TEAL)], col: GREYH }),
  // the ONE "YES": keen young psychologist, thin, moptop, maroon turtleneck
  S({ name: 'yes_expert', label: 'The Young Expert (YES)', size: 'thin', outfit: TURTLE, outfitPal: { a: MAROON, b: shade(MAROON, .8), c: GOLD } }, 'moptop', { col: SANDH }),
  // the Chef (analogy), fat: chef jacket and toque, orange kerchief
  S({ name: 'chef', label: 'The Chef', size: 'fat', outfit: CHEF, outfitPal: { a: WHITE, b: CHARCOAL, c: ORANGE } }, 'buzz', { col: BROWNH, hat: 'chef', hatCol: WHITE }, { stache: 'handlebar', col: BROWNH }),
  // the Viewer (analogy), standard: teal-striped pyjamas, cowlick
  S({ name: 'viewer', label: 'The Viewer', size: 'standard', outfit: PJS, outfitPal: { a: '#e6eef0', b: TEAL, c: WHITE } }, 'cowlick', { col: GINGER }, { beard: 'stubble', col: GINGER }),

  // ROOM ONE EXPERTS (10): varied bodies, hair, beards, glasses; olives, browns, greys, mustard, maroon
  S({ name: 'exp1', label: 'Expert 1', size: 'fat', outfit: SUIT(MUSTARD), outfitPal: { a: OLIVE, b: shade(OLIVE, .8), c: MUSTARD } }, 'combOver', { col: BROWNH }, { stache: 'walrus', acc: ['roundGlasses'], col: BROWNH }),
  S({ name: 'exp2', label: 'Expert 2', size: 'thin', outfit: TURTLE, outfitPal: { a: CHARCOAL, b: shade(CHARCOAL, .8), c: GOLD } }, 'elderGrey', { col: SILVER }, { beard: 'goatee', col: SILVER }),
  S({ name: 'exp3', label: 'Expert 3', size: 'standard', outfit: CARDI, outfitPal: { a: MUSTARD, b: CREAM, c: BROWN } }, 'feathered', { col: AUBURN }, { stache: 'chevron', acc: ['aviators'], col: AUBURN }),
  S({ name: 'exp4', label: 'Expert 4', size: 'standard', outfit: SUIT(OLIVE), outfitPal: { a: BROWN, b: shade(BROWN, .8), c: OLIVE } }, 'wildWhite', { col: '#ecebe6' }, { beard: 'full', col: '#ecebe6' }),
  S({ name: 'exp5', label: 'Expert 5', size: 'fat', outfit: CARDI, outfitPal: { a: AVOCADO, b: CREAM, c: BROWN } }, 'baldTufts', { col: DARKH }, { acc: ['squareGlasses'], col: DARKH }),
  S({ name: 'exp6', label: 'Expert 6', size: 'thin', outfit: SUIT(MAROON), outfitPal: { a: STEELG, b: shade(STEELG, .8), c: MAROON } }, 'slickBack', { col: DARKH }, { stache: 'horseshoe', col: DARKH }),
  S({ name: 'exp7', label: 'Expert 7', size: 'standard', outfit: TURTLE, outfitPal: { a: OLIVE, b: shade(OLIVE, .8), c: GOLD } }, 'afro', { col: DARKH }, { stache: 'chevron', col: DARKH }),
  S({ name: 'exp8', label: 'Expert 8', size: 'standard', outfit: BLOUSE, outfitPal: { a: CREAM, b: ORANGE, c: BROWN } }, 'lowBun', { col: BROWNH }, { acc: ['roundGlasses'], col: BROWNH }),
  S({ name: 'exp9', label: 'Expert 9', size: 'fat', outfit: SUIT(ORANGE), outfitPal: { a: WALNUT, b: shade(WALNUT, .8), c: ORANGE } }, 'sidePart', { col: GREYH }, { beard: 'short', acc: ['pipe'], col: GREYH }),
  S({ name: 'exp10', label: 'Expert 10', size: 'thin', outfit: CARDI, outfitPal: { a: PLUM, b: CREAM, c: GOLD } }, 'beehive', { col: BLONDE }, { acc: [catEye(MUSTARD)], col: BLONDE }),

  // ROOM THREE TEACHERS (6): cardigans in rust, cream, sage
  S({ name: 'teach1', label: 'Teacher 1', size: 'standard', outfit: TEACH, outfitPal: { a: SAGE, b: CREAM, c: BROWN } }, 'combOver', { col: SANDH }, { stache: 'bushy', col: SANDH }),
  S({ name: 'teach2', label: 'Teacher 2', size: 'thin', outfit: BLOUSE, outfitPal: { a: CREAM, b: AVOCADO, c: BROWN } }, 'lowBun', { col: DARKH }, { acc: [catEye(AVOCADO)], col: DARKH }),
  S({ name: 'teach3', label: 'Teacher 3', size: 'fat', outfit: CARDI, outfitPal: { a: RUST, b: CREAM, c: BROWN } }, 'grannyBun', { col: SILVER }, { acc: ['roundGlasses'], col: SILVER }),
  S({ name: 'teach4', label: 'Teacher 4', size: 'standard', outfit: TEACH, outfitPal: { a: MUSTARD, b: CREAM, c: BROWN } }, 'flattop', { col: BROWNH }, { acc: ['squareGlasses'], col: BROWNH }),
  S({ name: 'teach5', label: 'Teacher 5', size: 'thin', outfit: CARDI, outfitPal: { a: CREAM, b: WHITE, c: BROWN } }, 'pixie', { col: AUBURN }),
  S({ name: 'teach6', label: 'Teacher 6', size: 'fat', outfit: TEACH, outfitPal: { a: ORANGE, b: CREAM, c: WALNUT } }, 'baldTufts', { col: GREYH }, { stache: 'walrus', col: GREYH }),
];
