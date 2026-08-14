(() => {
  let startY = 0;
  let pulling = false;
  const main = document.querySelector('main');

  if (!main) return;

  main.addEventListener('touchstart', e => {
    if (main.scrollTop === 0) {
      startY = e.touches[0].clientY;
    }
  });

  main.addEventListener('touchmove', e => {
    const diff = e.touches[0].clientY - startY;
    if (diff > 80 && !pulling) {
      pulling = true;
      // Simple refresh – reload the page
      location.reload();
    }
  });

  main.addEventListener('touchend', () => {
    pulling = false;
  });
})();