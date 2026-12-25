(() => {
  const input = document.querySelector('#paper-search');
  if (!input) return;
  const cards = [...document.querySelectorAll('[data-paper]')];
  const count = document.querySelector('#result-count');
  const empty = document.querySelector('#no-results');
  const apply = () => {
    const words = input.value.toLocaleLowerCase().trim().split(/\s+/).filter(Boolean);
    let shown = 0;
    for (const card of cards) {
      const match = words.every(word => card.textContent.toLocaleLowerCase().includes(word));
      card.hidden = !match;
      if (match) shown++;
    }
    count.textContent = shown + ' of ' + cards.length + ' papers shown';
    empty.hidden = shown !== 0;
  };
  input.addEventListener('input', apply);
  document.querySelector('#clear-search').addEventListener('click', () => {input.value='';apply();input.focus();});
  apply();
})();
