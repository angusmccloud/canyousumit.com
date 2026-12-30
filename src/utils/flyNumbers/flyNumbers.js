const flyTime = 200; // Milliseconds

const getNumberElements = () => [...document.querySelectorAll('[data-rfd-draggable-id]')];

// Where every number is on the screen right now, by ID
export const getNumberPositions = () => {
  const positions = {};
  getNumberElements().forEach((element) => {
    positions[element.dataset.rfdDraggableId] = element.getBoundingClientRect();
  });
  return positions;
}

// Call after the numbers have moved, with where they used to be.
// The real numbers are already in their new spots, so this flies a temporary copy of each one over from the old spot.
export const flyNumbers = (oldPositions) => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  getNumberElements().forEach((element) => {
    const from = oldPositions[element.dataset.rfdDraggableId];
    const to = element.getBoundingClientRect();
    if (!from || (Math.abs(from.left - to.left) < 1 && Math.abs(from.top - to.top) < 1)) return;

    const copy = element.cloneNode(true);
    [...copy.attributes].filter((a) => a.name.startsWith('data-')).forEach((a) => copy.removeAttribute(a.name));
    copy.setAttribute('aria-hidden', 'true');
    Object.assign(copy.style, { position: 'fixed', left: `${to.left}px`, top: `${to.top}px`, pointerEvents: 'none' });
    // Right after the root puts it above the board, but below any modals
    document.getElementById('root').after(copy);

    // See-through (not hidden) so the real number can still be clicked while its copy is flying
    element.animate([{ opacity: 0 }, { opacity: 0 }], { duration: flyTime });
    const flight = copy.animate(
      [{ transform: `translate(${from.left - to.left}px, ${from.top - to.top}px)` }, { transform: 'none' }],
      { duration: flyTime, easing: 'ease-out' }
    );
    flight.onfinish = () => copy.remove();
    flight.oncancel = () => copy.remove();
  });
}
