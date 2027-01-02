// The other ways to cook a main, without the bath.
export const WAYS = {
  oven: 'Oven', air: 'Air fryer', stove: 'Stovetop', pressure: 'Pressure cooker', slow: 'Slow cooker', grill: 'Grill', steam: 'Steamer',
};

// The steps of one way. "b2" stands for the second step of `before`, "d1" for `during` and "f3" for `finish`.
export const stepsFor = (r, way) => r.ways[way].steps.map((step) => {
  const [, list, n] = step.match(/^([bdf])(\d+)$/) ?? [];
  return list ? { b: r.before, d: r.during, f: r.finish }[list]?.[n - 1] : step;
});
