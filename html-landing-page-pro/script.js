(function(){
  const cartBadge = document.getElementById('cartCount');
  const addBtn = document.getElementById('addToCart');
  const notifyForm = document.getElementById('notifyForm');
  const formMsg = document.getElementById('formMsg');
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Persist cart count
  const CART_KEY = 'aromax_cart_count';
  function getCount(){ return parseInt(localStorage.getItem(CART_KEY) || '0', 10); }
  function setCount(n){ localStorage.setItem(CART_KEY, String(n)); cartBadge.textContent = n; }
  setCount(getCount());

  addBtn?.addEventListener('click', () => {
    const n = getCount() + 1;
    setCount(n);
    addBtn.setAttribute('aria-describedby', 'addedNote');
    let note = document.getElementById('addedNote');
    if (!note){
      note = document.createElement('span');
      note.id = 'addedNote';
      note.className = 'sr-only';
      note.textContent = 'Added to cart';
      addBtn.parentNode.appendChild(note);
    }
  });

  notifyForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    formMsg.classList.remove('error','success');
    const email = (document.getElementById('email') || {}).value || '';
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!ok){
      formMsg.textContent = 'Please enter a valid email address.';
      formMsg.classList.add('error');
      return;
    }
    formMsg.textContent = 'Thanks! We\'ll email you when new scents drop.';
    formMsg.classList.add('success');
    notifyForm.reset();
  });
})();