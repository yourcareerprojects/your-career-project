/**
 * Cache a no-argument link generator.
 * Each batch checks every earlier batch, and each of those checks its own
 * predecessors. Without a cache, one call rebuilds the oldest list about
 * a million times.
 */
function memoize(fn) {
  let ready = false;
  let value;
  return function memoized() {
    if (!ready) {
      value = fn();
      ready = true;
    }
    return value;
  };
}

module.exports = { memoize };
