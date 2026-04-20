(() => {
  const PRICE = 39.99;

  // --- Gallery ---
  const mainImage = document.getElementById('mainImage');
  const thumbs = document.querySelectorAll('.thumb');
  thumbs.forEach(t => {
    t.addEventListener('click', () => {
      thumbs.forEach(x => x.classList.remove('active'));
      t.classList.add('active');
      const src = t.dataset.src;
      mainImage.style.opacity = '0';
      setTimeout(() => {
        mainImage.src = src;
        mainImage.style.opacity = '1';
      }, 120);
    });
  });

  // --- Color swatches ---
  const swatches = document.querySelectorAll('.swatch');
  const colorValue = document.getElementById('colorValue');
  swatches.forEach(s => {
    s.addEventListener('click', () => {
      swatches.forEach(x => x.classList.remove('active'));
      s.classList.add('active');
      colorValue.textContent = s.dataset.color;
    });
  });

  // --- Sizes ---
  const sizeButtons = document.querySelectorAll('.size');
  const sizeHint = document.getElementById('sizeHint');
  let selectedSize = null;
  sizeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      sizeButtons.forEach(x => x.classList.remove('active'));
      btn.classList.add('active');
      selectedSize = btn.dataset.size;
      sizeHint.textContent = `Selected: ${selectedSize}`;
      sizeHint.classList.remove('error');
    });
  });

  // --- Quantity ---
  const qtyInput = document.getElementById('qtyInput');
  const qtyMinus = document.getElementById('qtyMinus');
  const qtyPlus = document.getElementById('qtyPlus');
  const totalPrice = document.getElementById('totalPrice');

  const updateTotal = () => {
    const q = Math.max(1, Math.min(10, parseInt(qtyInput.value, 10) || 1));
    qtyInput.value = q;
    totalPrice.textContent = `$${(PRICE * q).toFixed(2)}`;
  };

  qtyMinus.addEventListener('click', () => {
    qtyInput.value = Math.max(1, parseInt(qtyInput.value, 10) - 1);
    updateTotal();
  });
  qtyPlus.addEventListener('click', () => {
    qtyInput.value = Math.min(10, parseInt(qtyInput.value, 10) + 1);
    updateTotal();
  });
  qtyInput.addEventListener('input', updateTotal);

  // --- Cart ---
  const cartCount = document.getElementById('cartCount');
  const addToCart = document.getElementById('addToCart');
  const buyNow = document.getElementById('buyNow');

  const showToast = (msg) => {
    const toast = document.getElementById('toast');
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => toast.classList.remove('show'), 2400);
  };

  const handleAdd = (redirect = false) => {
    if (!selectedSize) {
      sizeHint.textContent = 'Please choose a size before adding to cart.';
      sizeHint.classList.add('error');
      document.getElementById('sizes').scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    const qty = parseInt(qtyInput.value, 10) || 1;
    cartCount.textContent = parseInt(cartCount.textContent, 10) + qty;
    showToast(redirect
      ? `Checking out — ${qty} × ${selectedSize} (${colorValue.textContent})`
      : `Added: ${qty} × ${selectedSize} (${colorValue.textContent})`);
  };

  addToCart.addEventListener('click', () => handleAdd(false));
  buyNow.addEventListener('click', () => handleAdd(true));

  // --- Size guide modal ---
  const modal = document.getElementById('sizeGuideModal');
  const openBtn = document.getElementById('sizeGuideBtn');
  openBtn.addEventListener('click', () => {
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
  });
  modal.querySelectorAll('[data-close]').forEach(el => {
    el.addEventListener('click', () => {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
    });
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
    }
  });
})();
