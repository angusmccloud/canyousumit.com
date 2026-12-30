import seedrandom from 'seedrandom';

// Same algorithm as the (abandoned) shuffle-seed package, which can't run in an ES module build.
// The daily puzzle depends on this exact order, so changing it changes everyone's puzzle!
const seededShuffle = (array, seed) => {
  const rng = seedrandom(seed);
  const remaining = [...array];
  const shuffled = [];
  while (remaining.length > 0) {
    const index = Math.floor(rng() * remaining.length);
    shuffled.push(remaining.splice(index, 1)[0]);
  }
  return shuffled;
}

export default seededShuffle;
