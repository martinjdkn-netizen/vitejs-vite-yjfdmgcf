// ---------------------------------------------------------
// Types
// ---------------------------------------------------------
export type SigilElement = {
  name: string;
  type: 'major' | 'minor';
};

const major = (name: string): SigilElement => ({ name, type: 'major' });
const minor = (name: string): SigilElement => ({ name, type: 'minor' });

// ---------------------------------------------------------
// INTENTIONS (24)
// ---------------------------------------------------------
export const intentions: SigilElement[] = [
  major('Heal'),
  major('Protect'),
  major('Transform'),
  major('Create'),
  major('Release'),
  major('Restore'),
  major('Strengthen'),
  major('Purify'),
  major('Awaken'),
  major('Unbind'),
  major('Fortify'),
  major('Transcend'),

  minor('Soothe'),
  minor('Align'),
  minor('Clarify'),
  minor('Steady'),
  minor('Untangle'),
  minor('Balance'),
  minor('Ground'),
  minor('Ease'),
  minor('Lift'),
  minor('Guide'),
  minor('Calm'),
  minor('Trace Forward'),
];

// ---------------------------------------------------------
// MOTIONS (24)
// ---------------------------------------------------------
export const motions: SigilElement[] = [
  major('Gather'),
  major('Anchor'),
  major('Radiate'),
  major('Cut Through'),
  major('Rise'),
  major('Descend'),
  major('Encircle'),
  major('Drive'),
  major('Expand'),
  major('Unfold'),
  major('Arc Surge'),
  major('Bind Line'),

  minor('Spiral In'),
  minor('Spiral Out'),
  minor('Pulse'),
  minor('Breathe'),
  minor('Lean Forward'),
  minor('Diffuse'),
  minor('Drift'),
  minor('Sway'),
  minor('Low Sweep'),
  minor('Soft Turn'),
  minor('Flicker'),
  minor('Roll'),
];

// ---------------------------------------------------------
// STRUCTURES (24)
// ---------------------------------------------------------
export const structures: SigilElement[] = [
  major('Horizon'),
  major('Pillar'),
  major('Vessel'),
  major('Bridge'),
  major('Spine'),
  major('Ring Gate'),
  major('Twin Path'),
  major('Core Line'),
  major('Broken Circle'),
  major('Tri-Spoke'),
  major('Chevron Frame'),
  major('Bound Axis'),

  minor('Arc'),
  minor('Crossline'),
  minor('Knot'),
  minor('Tilt'),
  minor('Fragment'),
  minor('Split Curve'),
  minor('Loop Trace'),
  minor('Feather Fold'),
  minor('Shallow V'),
  minor('Cradle'),
  minor('Stem'),
  minor('Grain Line'),
];

// ---------------------------------------------------------
// LAYERS (24)
// ---------------------------------------------------------
export const layers: SigilElement[] = [
  major('Mind / Air Field'),
  major('Heart / Water Field'),
  major('Gut / Instinct Field'),
  major('Root / Earth Field'),
  major('Crown / Aether Field'),
  major('Mythic Layer'),
  major('Memory Layer'),
  major('Shadow Layer'),
  major('Vital Layer'),
  major('Dream Stratum'),
  major('Ancestral Weft'),
  major('Signal Plane'),

  minor('Soft Field'),
  minor('Veil Layer'),
  minor('Trace Layer'),
  minor('Echo Layer'),
  minor('Boundary Layer'),
  minor('Hollow Layer'),
  minor('Feint Veil'),
  minor('Silt Layer'),
  minor('Glimmer Film'),
  minor('Milkglass Field'),
  minor('Quiet Drift'),
  minor('Underlight Layer'),
];

// ---------------------------------------------------------
// ARCHETYPES (24)
// ---------------------------------------------------------
export const archetypes: SigilElement[] = [
  major('Flame'),
  major('Serpent'),
  major('Wing'),
  major('Eye'),
  major('Bloom'),
  major('Mountain'),
  major('River'),
  major('Mask'),
  major('Star'),
  major('Key'),
  major('Horn'),
  major('Root'),

  minor('Seed'),
  minor('Shell'),
  minor('Echo'),
  minor('Shadow'),
  minor('Drift'),
  minor('Ember'),
  minor('Fang'),
  minor('Feather'),
  minor('Spore'),
  minor('Pebble'),
  minor('Curl'),
  minor('Whisper'),
];

// ---------------------------------------------------------
// ACCENTS (24)
// ---------------------------------------------------------
export const accents: SigilElement[] = [
  major('Dots'),
  major('Thorns'),
  major('Flares'),
  major('Shadow Halo'),
  major('Fragment Sparks'),
  major('Blade Tips'),
  major('Pulse Marks'),
  major('Glow Edge'),
  major('Cinder Drops'),
  major('Break Lines'),
  major('Crosshatch'),
  major('Core Ember'),

  minor('Dust'),
  minor('Soft Grain'),
  minor('Fine Drip'),
  minor('Pinpoint'),
  minor('FeatherLight'),
  minor('Whisper Marks'),
  minor('Micro-fracture'),
  minor('Scuff'),
  minor('Faint Arc'),
  minor('Brush Mist'),
  minor('Echo Dot'),
  minor('Quiet Break'),
];

// ---------------------------------------------------------
// EXPORT GROUPED
// ---------------------------------------------------------
export const sigilData = {
  intentions,
  motions,
  structures,
  layers,
  archetypes,
  accents,
};
