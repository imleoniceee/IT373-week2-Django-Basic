function toggleText() {
  const full = document.getElementById('full');
  const btn = event.target;
  if (full.style.display === 'none') {
    full.style.display = 'block';
    btn.textContent = 'Show less';
  } else {
    full.style.display = 'none';
    btn.textContent = 'Read more';
  }
}