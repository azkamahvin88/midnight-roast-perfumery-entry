// Midnight Roast: Bitter Coffee, Vanilla Underneath — entry for make.fun bounty u-goldbars-kitchen-perfumery-an-inspired-by-black-b10415b4
// Deterministic, no network: builds the text, validates it against the
// gate (1..1000 chars), writes /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';

const TEXT = "Midnight Roast \u2014 inspired-by, not the original formula (30g batch)\nPerfumer's alcohol 25.2g; coffee CO2 extract 1.05g; vanilla absolute 1.2g; jasmine absolute 0.45g; orange blossom absolute 0.3g; pear accord (10% in alcohol) 0.3g; pink pepper oil 0.15g; patchouli oil 0.6g; cedarwood oil 0.75g.\nDissolve the vanilla and coffee in half the alcohol, warming the vial in your palm; add patchouli and cedar, then jasmine, orange blossom, pear and pink pepper; top up with the rest, cap and shake.\nMacerate 14 days in the dark, shaking daily; chill 48 hours, coffee-filter into a spray bottle, cure 7 more days. The bitter coffee stays ahead of the vanilla, so it reads dark gourmand, never a cafe latte.\nPatch-test one spray inside the elbow, wait 24 hours; skip broken or sensitive skin, keep from eyes and flame.";
const CAP = 1000;

function validate(text: string): void {
  const n = [...text].length;
  if (n < 1 || n > CAP) throw new Error(`length ${n} outside 1..${CAP}`);
  
  if (!text.trim()) throw new Error('empty entry');
}

validate(TEXT);
mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', TEXT + '\n', 'utf8');
console.log(TEXT);
