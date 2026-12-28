import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { convert } from '../index.mjs';

function closeTo(actual, expected) {
  const tolerance = 1e-10 * Math.max(1, Math.abs(expected));
  assert.ok(Math.abs(actual - expected) <= tolerance, `expected ${expected}, got ${actual}`);
}

test('international length definitions agree across metric and customary units', () => {
  closeTo(convert(1, 'in', 'mm'), 25.4);
  closeTo(convert(6, 'ft', 'cm'), 182.88);
  closeTo(convert(3, 'ft', 'yd'), 1);
  closeTo(convert(1, 'mi', 'km'), 1.609344);
  closeTo(convert(0, 'm', 'in'), 0);
});

test('temperature conversion accounts for offsets as well as scale', () => {
  closeTo(convert(32, 'F', 'C'), 0);
  closeTo(convert(100, 'C', 'F'), 212);
  closeTo(convert(-40, 'C', 'F'), -40);
  closeTo(convert(0, 'K', 'C'), -273.15);
  closeTo(convert(68, 'F', 'K'), 293.15);
});

test('conversions across multiple units round-trip within floating-point tolerance', () => {
  const yards = convert(42195, 'm', 'yd');
  const miles = convert(yards, 'yd', 'mi');
  closeTo(convert(miles, 'mi', 'm'), 42195);

  const kelvin = convert(-17.25, 'C', 'K');
  const fahrenheit = convert(kelvin, 'K', 'F');
  closeTo(convert(fahrenheit, 'F', 'C'), -17.25);
});

test('only finite numbers are accepted, even when both units are the same', () => {
  for (const value of ['2', null, undefined, false, NaN, Infinity, -Infinity]) {
    assert.throws(() => convert(value, 'm', 'm'), TypeError);
  }
});

test('unknown units and cross-dimension conversions are rejected', () => {
  for (const [from, to] of [['kg', 'm'], ['C', 'unknown'], ['ft', 'F'], ['K', 'cm']]) {
    assert.throws(() => convert(1, from, to), RangeError);
  }
});

test('the catalog and examples agree with the library', () => {
  const read = name => JSON.parse(readFileSync(new URL(name, import.meta.url), 'utf8'));
  const groups = Object.values(read('../units.json'));
  for (const units of groups) {
    for (const unit of units) closeTo(convert(convert(10, unit, units[0]), units[0], unit), 10);
  }
  for (const { value, from, to, result } of read('../examples.json')) {
    assert.ok(groups.some(units => units.includes(from) && units.includes(to)));
    closeTo(convert(value, from, to), result);
  }
});
