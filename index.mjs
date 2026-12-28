const metres = new Map([
  ['mm', 0.001], ['cm', 0.01], ['m', 1], ['km', 1000],
  ['in', 0.0254], ['ft', 0.3048], ['yd', 0.9144], ['mi', 1609.344],
]);

// Convert temperature readings through Celsius. Differences have other rules.
const temperatures = new Map([
  ['C', { toC: x => x, fromC: x => x }],
  ['F', { toC: x => (x - 32) / 1.8, fromC: x => x * 1.8 + 32 }],
  ['K', { toC: x => x - 273.15, fromC: x => x + 273.15 }],
]);

/** Convert a finite reading between two units of the same kind. */
export function convert(value, from, to) {
  if (!Number.isFinite(value)) throw new TypeError('Expected a finite number.');
  if (metres.has(from) && metres.has(to)) {
    return value * (metres.get(from) / metres.get(to));
  }
  if (temperatures.has(from) && temperatures.has(to)) {
    if (from === to) return value;
    return temperatures.get(to).fromC(temperatures.get(from).toC(value));
  }
  throw new RangeError('Choose two known lengths or two known temperatures.');
}
