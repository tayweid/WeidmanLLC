// Tap a photo to enlarge it. The words come from the page itself, so there is
// nothing to update here when a title, sentence or photo changes.
(() => {
  const links = [...document.querySelectorAll('[data-photo]')];
  if (!links.length || !window.HTMLDialogElement) return; // links still open the photo

  const icon = (d) => `<svg viewBox="0 0 20 20" aria-hidden="true"><path d="${d}"/></svg>`;
  const viewer = document.createElement('dialog');
  viewer.className = 'viewer';
  viewer.setAttribute('aria-label', 'Photo');
  viewer.innerHTML = `
    <div class="viewer-photo"><img alt=""></div>
    <div class="viewer-bar">
      <div class="viewer-words"><strong></strong><span class="line"></span><span class="count"></span><a>Watch the video</a></div>
      <div class="viewer-buttons">
        <button type="button" data-go="-1" aria-label="Previous photo">${icon('M13 3 L6 10 L13 17')}</button>
        <button type="button" data-close aria-label="Close photo" autofocus>${icon('M4 4 L16 16 M16 4 L4 16')}</button>
        <button type="button" data-go="1" aria-label="Next photo">${icon('M7 3 L14 10 L7 17')}</button>
      </div>
    </div>`;
  document.body.append(viewer);

  const $ = (s) => viewer.querySelector(s);
  let at = 0;

  const show = (i) => {
    at = (i + links.length) % links.length;
    const link = links[at];
    const job = link.closest('.job');
    const same = job ? links.filter((l) => l.closest('.job') === job) : [];
    const video = link.parentElement.querySelector('.play');
    const image = $('img');
    image.src = link.href;
    image.alt = link.querySelector('img').alt;
    $('.viewer-words').hidden = !job;
    $('strong').textContent = job?.querySelector('h2')?.textContent ?? '';
    $('.line').textContent = job?.querySelector(':scope > p')?.textContent ?? '';
    $('.count').textContent = same.length > 1 ? `${same.indexOf(link) + 1} of ${same.length}` : '';
    $('.viewer-words a').hidden = !video;
    if (video) $('.viewer-words a').href = video.href;
  };

  links.forEach((link, i) => link.addEventListener('click', (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return; // let people open it in a new tab
    e.preventDefault();
    show(i);
    viewer.showModal();
  }));

  viewer.addEventListener('click', (e) => {
    const button = e.target.closest('button');
    if (button?.dataset.go) show(at + Number(button.dataset.go));
    else if (button || e.target.matches('.viewer-photo')) viewer.close();
  });
  viewer.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') show(at - 1);
    if (e.key === 'ArrowRight') show(at + 1);
  });

  // Swipe between photos on a phone
  let startX = null;
  viewer.addEventListener('touchstart', (e) => { startX = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
  viewer.addEventListener('touchend', (e) => {
    if (startX === null) return;
    const moved = e.changedTouches[0].clientX - startX;
    if (Math.abs(moved) > 50) show(at + (moved < 0 ? 1 : -1));
    startX = null;
  });

  // Put people back at the photo they ended on
  viewer.addEventListener('close', () => {
    links[at].focus({ preventScroll: true });
    links[at].scrollIntoView({ block: 'nearest' });
  });
})();
