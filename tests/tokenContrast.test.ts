import assert from 'node:assert/strict';
import { test } from 'node:test';
import { contrastLevel, contrastRatio } from '../components/bento/tokenContrast';

test('computes contrast from opaque in-gamut OKLCH colors', () => {
  const blackWhite = contrastRatio('oklch(0 0 0)', 'oklch(1 0 0)');
  const grayWhite = contrastRatio('oklch(50% 0 0deg)', 'oklch(100% 0 0)');
  assert.ok(blackWhite !== null && Math.abs(blackWhite - 21) < 0.000001);
  assert.ok(grayWhite !== null && Math.abs(grayWhite - 6) < 0.000001);
  assert.equal(contrastRatio('oklch(0.5 0 0)', 'oklch(0.5 0 0)'), 1);
});

test('handles Lab colors emitted by the CSS build for the same theme tokens', () => {
  const lab = contrastRatio('lab(28.3616% -0.327364 1.21818)', 'lab(96.2322% 0.264257 -0.965226)');
  const oklch = contrastRatio('oklch(0.382183 0.003335 106.556)', 'oklch(0.967717 0.002653 286.35)');
  assert.ok(lab !== null && oklch !== null && Math.abs(lab - oklch) < 0.0001);
});

test('does not classify rounded-up ratios as passing', () => {
  assert.equal(contrastLevel(4.499), 'Fail');
  assert.equal(contrastLevel(4.5), 'AA');
  assert.equal(contrastLevel(6.999), 'AA');
  assert.equal(contrastLevel(7), 'AAA');
});

test('reports unsupported, translucent, and out-of-gamut colors as unavailable', () => {
  assert.equal(contrastRatio('rgb(0 0 0)', 'oklch(1 0 0)'), null);
  assert.equal(contrastRatio('oklch(0 0 0 / 0.5)', 'oklch(1 0 0)'), null);
  assert.equal(contrastRatio('oklch(0.7 0.4 30)', 'oklch(1 0 0)'), null);
});
