(() => {
  const promiseBtn = document.getElementById('promiseBtn');
  if (!promiseBtn) return;

  const diaryPaper = document.querySelector('.diary-paper');
  const diaryTitle = document.querySelector('.diary-title');
  const announce = document.getElementById('promiseAnnounce');


  // Start hidden until user confirms
  if (diaryPaper) {
    diaryPaper.style.display = 'none';
  }

  if (diaryTitle) {
    // Optional: keep title visible; no action needed
  }

  promiseBtn.addEventListener('click', () => {
    // promise button click reveals diary (no popup)

    if (announce) announce.textContent = 'I trust you bebeh :P ✨';

    if (diaryPaper) {
      diaryPaper.style.display = 'block';
    }

    // Disable button after reveal
    promiseBtn.disabled = true;
    const w = document.getElementById('promiseWord');

    if (w) w.textContent = 'PROMISED ✓';
    else promiseBtn.textContent = 'PROMISED ✓';

  });
})();

