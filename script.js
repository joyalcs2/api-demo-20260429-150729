// Minimal storefront logic for landing page conversions
(function() {
  const products = [
    { id: 'rx-runner', name: 'RX Runner', price: 98, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1600&auto=format&fit=crop', rating: 4.8 },
    { id: 'aero-lite', name: 'Aero Lite', price: 112, image: 'https://images.unsplash.com/photo-1543508282-6319a3e2621f?q=80&w=1600&auto=format&fit=crop', rating: 4.7 },
    { id: 'urban-glide', name: 'Urban Glide', price: 89, image: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1600&auto=format&fit=crop', rating: 4.6 },
    { id: 'trail-max', name: 'Trail Max', price: 129, image: 'https://images.unsplash.com/photo-1595341888016-a392ef81b7de?q=80&w=1600&auto=format&fit=crop', rating: 4.9 },
    { id: 'studio-flex', name: 'Studio Flex', price: 84, image: 'https://images.unsplash.com/photo-1542291023-49d9d6f22691?q=80&w=1600&auto=format&fit=crop', rating: 4.5 },
    { id: 'daily-foam', name: 'Daily Foam', price: 76, image: 'https://images.unsplash.com/photo-1539185441755-769473a23570?q=80&w=1600&auto=format&fit=crop', rating: 4.7 },
  ];

  const testimonials = [
    { quote: 'Cloud-soft comfort. I ran a half marathon with zero hotspots.', who: 'Jesse P.' },
    { quote: 'Finally, shoes that look as good as they feel. Wearing daily.', who: 'Monica R.' },
    { quote: 'Supportive without bulk. My knees and back thank you.', who: 'Amit K.' },
  ];

  const grid = document.getElementById('product-grid');
  const cartFab = document.getElementById('cartFab');
  const cartDrawer = document.getElementById('cartDrawer');
  const cartItems = document.getElementById('cartItems');
  const cartCount = document.getElementById('cartCount');
  const cartTotal = document.getElementById('cartTotal');
  const cartTotal2 = document.getElementById('cartTotal2');
  const offerBtn = document.getElementById('open-offer');
  const offerModal = document.getElementById('offerModal');
  const offerForm = document.getElementById('offerForm');
  const emailInput = document.getElementById('emailInput');

  const state = {
    cart: [],
    add(item) {
      const found = this.cart.find(i => i.id === item.id);
      if (found) found.qty += 1; else this.cart.push({ ...item, qty: 1 });
      renderCart();
    },
    remove(id) {
      this.cart = this.cart.filter(i => i.id !== id);
      renderCart();
    },
    total() {
      return this.cart.reduce((s, i) => s + i.price * i.qty, 0);
    },
    count() {
      return this.cart.reduce((s, i) => s + i.qty, 0);
    }
  };

  function money(n) { return n.toFixed(2); }

  function productCard(p) {
    const el = document.createElement('div');
    el.className = 'card';
    el.innerHTML = `
      <div class="media"><img alt="${p.name}" src="${p.image}" loading="lazy" /></div>
      <div class="body">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:10px;">
          <strong>${p.name}</strong>
          <span class="rating">★ ${p.rating}</span>
        </div>
        <div class="price">$${money(p.price)}</div>
        <div class="add">
          <button class="btn add-to-cart" data-id="${p.id}">Add to cart</button>
          <button class="btn view" data-view="${p.id}">View</button>
        </div>
      </div>`;
    return el;
  }

  function renderProducts() {
    const frag = document.createDocumentFragment();
    products.forEach(p => frag.appendChild(productCard(p)));
    grid.appendChild(frag);
  }

  function renderCart() {
    cartItems.innerHTML = '';
    if (!state.cart.length) {
      cartItems.innerHTML = '<div style="color:#9aa4af; text-align:center; padding:24px;">Your cart is empty</div>';
    } else {
      state.cart.forEach(i => {
        const row = document.createElement('div');
        row.className = 'item';
        row.innerHTML = `
          <img src="${i.image}" alt="${i.name}" />
          <div>
            <div style="font-weight:800;">${i.name}</div>
            <small style="color:#9aa4af;">Qty ${i.qty}</small>
          </div>
          <div style="text-align:right;">
            <div style="font-weight:800;">$${money(i.price * i.qty)}</div>
            <button class="btn view" data-remove="${i.id}">Remove</button>
          </div>`;
        cartItems.appendChild(row);
      });
    }
    cartCount.textContent = state.count();
    const t = state.total();
    cartTotal.textContent = money(t);
    cartTotal2.textContent = money(t);
  }

  function toggleDrawer(open) {
    cartDrawer.classList.toggle('open', open);
    cartDrawer.setAttribute('aria-hidden', String(!open));
  }

  // Event delegation
  document.addEventListener('click', (e) => {
    const t = e.target;
    if (t.matches('.add-to-cart')) {
      const id = t.getAttribute('data-id');
      const item = products.find(p => p.id === id);
      state.add(item);
      toggleDrawer(true);
    }
    if (t.matches('[data-remove]')) {
      const id = t.getAttribute('data-remove');
      state.remove(id);
    }
    if (t === cartFab) {
      toggleDrawer(!cartDrawer.classList.contains('open'));
    }
    if (t.id === 'checkoutBtn') {
      alert('Checkout not implemented in demo.');
    }
  });

  // FAQ accordion
  document.querySelectorAll('.faq-item .faq-q').forEach(q => {
    q.addEventListener('click', () => {
      q.parentElement.classList.toggle('open');
    });
  });

  // Offer modal logic
  const offerKey = 'stride_offer_claimed';
  function maybeShowOffer() {
    if (localStorage.getItem(offerKey)) return;
    if (offerModal && offerModal.showModal) {
      offerModal.showModal();
    }
  }
  offerBtn?.addEventListener('click', (e) => {
    e.preventDefault();
    maybeShowOffer();
  });
  offerForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = emailInput.value.trim();
    if (!email) return;
    localStorage.setItem(offerKey, 'true');
    offerModal.close();
    setTimeout(() => alert('Thanks! Your code is WELCOME10'), 50);
  });
  offerModal?.addEventListener('click', (e) => {
    const dialog = e.target;
    const rect = dialog.getBoundingClientRect();
    if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) {
      dialog.close();
    }
  });

  // Countdown for announcement bar (3 hours rolling)
  const countdownEl = document.getElementById('countdown');
  const until = Date.now() + 3 * 60 * 60 * 1000;
  function tick() {
    const d = Math.max(0, until - Date.now());
    const h = Math.floor(d / 3_600_000);
    const m = Math.floor((d % 3_600_000) / 60_000);
    const s = Math.floor((d % 60_000) / 1000);
    countdownEl.textContent = `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
    if (d <= 0) clearInterval(iv);
  }
  const iv = setInterval(tick, 1000); tick();

  // Footer year
  document.getElementById('year').textContent = new Date().getFullYear();

  // Init
  renderProducts();
  renderCart();
})();
