(function () {
  const container = document.getElementById('stars-bg');
  if (!container) return;

  const COUNT = 200;
  const frag = document.createDocumentFragment();

  for (let i = 0; i < COUNT; i++) {
    const star = document.createElement('div');
    star.className = 'star';

    const size    = Math.random() * 2 + 0.5;
    const opacity = (Math.random() * 0.55 + 0.15).toFixed(2);
    const dur     = (Math.random() * 3.5 + 1.8).toFixed(2);
    const dly     = (Math.random() * 5).toFixed(2);

    star.style.cssText = [
      `left:${(Math.random() * 100).toFixed(2)}%`,
      `top:${(Math.random() * 100).toFixed(2)}%`,
      `width:${size.toFixed(1)}px`,
      `height:${size.toFixed(1)}px`,
      `--op:${opacity}`,
      `--dur:${dur}s`,
      `--dly:${dly}s`,
    ].join(';');

    frag.appendChild(star);
  }

  container.appendChild(frag);
})();
