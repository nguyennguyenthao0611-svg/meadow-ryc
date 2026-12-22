/**
 * Meadow Zoo — Shared Vanilla JavaScript
 * Handles navigation toggle, catalog data, seasonal filtering,
 * product detail modal, localStorage cart, and 5-step order calculation.
 */

(function () {
  'use strict';

  var CART_STORAGE_KEY = 'meadowZooCart';
  var GIFT_STORAGE_KEY = 'meadowZooGiftWrap';
  var FREE_SHIPPING_THRESHOLD = 1200;
  var GIFT_WRAP_FEE = 50;
  var SHIPPING_RATES = {
    '711': 60,
    family: 60,
    delivery: 100
  };
  var SHIPPING_LABELS = {
    '711': '7-ELEVEN 超商取貨',
    family: '全家超商取貨',
    delivery: '宅配到府'
  };
  var PLACEHOLDER_IMAGE = 'images/placeholder.svg';

  /** Starter 8 seasonal plush toys from PRD 4.2 */
  var PRODUCTS = [
    {
      id: 'daisy-bunny',
      season: 'spring',
      seasonLabel: 'Spring',
      tag: 'BEST SELLER',
      tagClass: 'tag-bestseller',
      name: 'Daisy Bunny',
      story: '戴著小雛菊裝飾的白色兔子，象徵春天的花朵與新的開始。',
      meetYourFriend: '我是 Daisy Bunny！最喜歡在暖陽微風的春日草地上野餐，頭上的小雛菊是我每天早起採摘的幸運花飾。無論是放在書桌陪伴讀書，或送給迎向新生活的朋友，我都能帶來滿滿好心情。',
      size: '20 cm',
      material: 'Polyester Plush',
      price: 680,
      image: 'images/daisy-bunny.jpg',
      alt: 'Daisy Bunny 戴著小雛菊裝飾的白色兔子毛絨玩具'
    },
    {
      id: 'mint-frog',
      season: 'spring',
      seasonLabel: 'Spring',
      tag: 'NEW',
      tagClass: 'tag-new',
      name: 'Mint Frog',
      story: '可愛的綠色小青蛙，喜歡探索雨後的花園。',
      meetYourFriend: '我是 Mint Frog！剛下過春雨的花園是我最愛的冒險基地，帶著清新薄荷綠的 Soft Plush 絨毛，摸起來就像春天的嫩葉一樣舒服柔軟。',
      size: '18 cm',
      material: 'Soft Plush',
      price: 590,
      image: 'images/mint-frog.jpg',
      alt: 'Mint Frog 頭戴小雛菊、坐在荷葉上的綠色小青蛙毛絨玩偶'
    },
    {
      id: 'sunny-seal',
      season: 'summer',
      seasonLabel: 'Summer',
      tag: 'SEASONAL',
      tagClass: 'tag-seasonal',
      name: 'Sunny Seal',
      story: '白色小海豹，喜歡陽光與海洋，搭配藍色夏日配件。',
      meetYourFriend: '我是 Sunny Seal！總愛躺在海灣沙灘上曬太陽，身上別著亮眼的藍色夏日配件。短毛絨布料清爽細緻，陪你度過每個熱情晴朗的夏日時光。',
      size: '20 cm',
      material: 'Short Plush',
      price: 650,
      image: 'images/sunny-seal.jpg',
      alt: 'Sunny Seal 搭配藍色夏日配件的白色小海豹毛絨玩具'
    },
    {
      id: 'coco-duck',
      season: 'summer',
      seasonLabel: 'Summer',
      tag: 'NEW',
      tagClass: 'tag-new',
      name: 'Coco Duck',
      story: '黃色小鴨，喜歡探索海邊，呈現活潑的夏日氣氛。',
      meetYourFriend: '我是 Coco Duck！擁有像陽光一樣明亮的黃色絨毛，最喜歡跟著海浪節奏搖搖晃晃散步。只要我在身邊，每天都像在海邊度假一樣輕鬆愉快！',
      size: '18 cm',
      material: 'Soft Plush',
      price: 590,
      image: 'images/coco-duck.jpg',
      alt: 'Coco Duck 戴著藍色帽子與藍色圍巾、胸前掛著小相機的黃色小鴨毛絨玩偶'
    },
    {
      id: 'maple-fox',
      season: 'autumn',
      seasonLabel: 'Autumn',
      tag: 'BEST SELLER',
      tagClass: 'tag-bestseller',
      name: 'Maple Fox',
      story: '橘色小狐狸，喜歡收集楓葉及探索森林。',
      meetYourFriend: '我是 Maple Fox！每到秋天就會帶著小背包到森林裡尋找形狀最完美的橘紅楓葉。22 cm 的蓬鬆抱感，最適合在微涼的秋夜裡一起窩在沙發追劇看書。',
      size: '22 cm',
      material: 'Polyester Plush',
      price: 790,
      image: 'images/maple-fox.jpg',
      alt: 'Maple Fox 喜歡收集楓葉的橘色小狐狸毛絨玩具'
    },
    {
      id: 'hazel-hedgehog',
      season: 'autumn',
      seasonLabel: 'Autumn',
      tag: 'SEASONAL',
      tagClass: 'tag-seasonal',
      name: 'Hazel Hedgehog',
      story: '棕色小刺蝟，喜歡躲在秋天的落葉下休息。',
      meetYourFriend: '我是 Hazel Hedgehog！別看我是小刺蝟，其實背上的絨毛超級柔軟好摸喔！最喜歡鑽進暖烘烘的落葉堆裡打盹，是桌面最安靜療癒的守護夥伴。',
      size: '18 cm',
      material: 'Soft Plush',
      price: 720,
      image: 'images/hazel-hedgehog.jpg',
      alt: 'Hazel Hedgehog 戴著橘棕色圍巾、置身秋天落葉中的棕色刺蝟毛絨玩偶'
    },
    {
      id: 'snowy-bear',
      season: 'winter',
      seasonLabel: 'Winter',
      tag: 'BEST SELLER',
      tagClass: 'tag-bestseller',
      name: 'Snowy Bear',
      story: '白色北極熊，搭配紅色圍巾，帶來溫暖的冬季感。',
      meetYourFriend: '我是 Snowy Bear！雪白的絨毛配上亮眼的暖紅圍巾，就是為了替寒冷的冬天送來大大的擁抱。無論是聖誕交換禮物或冬日陪伴，我都是最暖心的選擇。',
      size: '22 cm',
      material: 'Soft Plush',
      price: 890,
      image: 'images/snowy-bear.jpg',
      alt: 'Snowy Bear 搭配紅色圍巾的白色北極熊毛絨玩具'
    },
    {
      id: 'frosty-penguin',
      season: 'winter',
      seasonLabel: 'Winter',
      tag: 'NEW',
      tagClass: 'tag-new',
      name: 'Frosty Penguin',
      story: '戴著淺藍色耳罩的小企鵝，象徵冬天的雪地。',
      meetYourFriend: '我是 Frosty Penguin！戴著最喜歡的淺藍色毛絨耳罩，準備好陪你在雪白季節裡一起散步！圓滾滾的身材讓每一次握在手心都充滿幸福感。',
      size: '20 cm',
      material: 'Polyester Plush',
      price: 850,
      image: 'images/frosty-penguin.jpg',
      alt: 'Frosty Penguin 戴著藍色耳罩與藍色圍巾、在冬季雪景中的黑白企鵝毛絨玩偶'
    }
  ];

  var toastTimer = null;

  /** Find product object by ID */
  function getProductById(productId) {
    for (var i = 0; i < PRODUCTS.length; i += 1) {
      if (PRODUCTS[i].id === productId) {
        return PRODUCTS[i];
      }
    }
    return null;
  }

  /** Format currency as NT$ X,XXX */
  function formatCurrency(amount) {
    return 'NT$ ' + Number(amount).toLocaleString('en-US');
  }

  /** Safely read cart items from localStorage */
  function getCart() {
    try {
      var raw = window.localStorage.getItem(CART_STORAGE_KEY);
      if (!raw) {
        return [];
      }
      var parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) {
        return [];
      }
      var validItems = [];
      for (var i = 0; i < parsed.length; i += 1) {
        var entry = parsed[i];
        if (
          entry &&
          typeof entry.id === 'string' &&
          getProductById(entry.id) &&
          Number.isInteger(entry.quantity) &&
          entry.quantity > 0
        ) {
          validItems.push({ id: entry.id, quantity: entry.quantity });
        }
      }
      return validItems;
    } catch (err) {
      return [];
    }
  }

  /** Safely persist cart items to localStorage */
  function saveCart(cart) {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch (err) {
      // Ignore storage quota or private mode failures gracefully
    }
    updateCartBadge();
  }

  /** Read gift wrap preference from localStorage */
  function getGiftWrapPreference() {
    try {
      return window.localStorage.getItem(GIFT_STORAGE_KEY) === 'true';
    } catch (err) {
      return false;
    }
  }

  /** Save gift wrap preference to localStorage */
  function saveGiftWrapPreference(enabled) {
    try {
      window.localStorage.setItem(GIFT_STORAGE_KEY, enabled ? 'true' : 'false');
    } catch (err) {
      // Ignore storage errors gracefully
    }
  }

  /** Calculate cart total item count and subtotal */
  function getCartTotals(cart) {
    var totalQty = 0;
    var subtotal = 0;
    for (var i = 0; i < cart.length; i += 1) {
      var product = getProductById(cart[i].id);
      if (product) {
        totalQty += cart[i].quantity;
        subtotal += product.price * cart[i].quantity;
      }
    }
    return { totalQty: totalQty, subtotal: subtotal };
  }

  /** Update header cart badge across all pages */
  function updateCartBadge() {
    var badge = document.getElementById('cart-badge');
    if (!badge) {
      return;
    }
    var totals = getCartTotals(getCart());
    badge.textContent = String(totals.totalQty);
  }

  /** Add 1 unit of a product to cart */
  function addToCart(productId, showFeedback) {
    var product = getProductById(productId);
    if (!product) {
      return false;
    }
    var cart = getCart();
    var found = false;
    for (var i = 0; i < cart.length; i += 1) {
      if (cart[i].id === productId) {
        cart[i].quantity += 1;
        found = true;
        break;
      }
    }
    if (!found) {
      cart.push({ id: productId, quantity: 1 });
    }
    saveCart(cart);

    if (showFeedback !== false) {
      showToast('已將 ' + product.name + ' 加入購物車！');
    }
    refreshCartViews();
    return true;
  }

  /** Update item quantity by delta (+1 or -1) */
  function updateCartQuantity(productId, delta) {
    var cart = getCart();
    var nextCart = [];
    for (var i = 0; i < cart.length; i += 1) {
      if (cart[i].id === productId) {
        var nextQty = cart[i].quantity + delta;
        if (nextQty > 0) {
          nextCart.push({ id: productId, quantity: nextQty });
        }
      } else {
        nextCart.push(cart[i]);
      }
    }
    saveCart(nextCart);
    refreshCartViews();
  }

  /** Remove an item completely from cart */
  function removeFromCart(productId) {
    var cart = getCart();
    var nextCart = [];
    for (var i = 0; i < cart.length; i += 1) {
      if (cart[i].id !== productId) {
        nextCart.push(cart[i]);
      }
    }
    saveCart(nextCart);
    refreshCartViews();
  }

  /** Show temporary toast banner */
  function showToast(message) {
    var toast = document.getElementById('toast-banner');
    if (!toast) {
      return;
    }
    toast.textContent = message;
    toast.classList.add('is-visible');
    if (toastTimer) {
      window.clearTimeout(toastTimer);
    }
    toastTimer = window.setTimeout(function () {
      toast.classList.remove('is-visible');
    }, 2600);
  }

  /** Refresh any open Cart Modal and Order Page views */
  function refreshCartViews() {
    var cartModal = document.getElementById('cart-modal');
    if (cartModal && cartModal.classList.contains('is-open')) {
      renderCartModal();
    }
    if (document.getElementById('order-cart-list')) {
      renderOrderPageCart();
      updateOrderSummary();
    }
  }

  /** Mobile Hamburger Navigation Toggle */
  function initNavToggle() {
    var toggleBtn = document.getElementById('nav-toggle');
    var nav = document.getElementById('primary-nav');
    if (!toggleBtn || !nav) {
      return;
    }

    toggleBtn.addEventListener('click', function () {
      var isOpen = nav.classList.toggle('is-open');
      toggleBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    nav.addEventListener('click', function (event) {
      if (event.target.closest('a.nav-link') && nav.classList.contains('is-open')) {
        nav.classList.remove('is-open');
        toggleBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /** Create product card HTML markup */
  function createProductCardHtml(product) {
    return (
      '<article class="product-card" data-product-id="' + product.id + '">' +
        '<div class="product-media" data-open-modal="' + product.id + '">' +
          '<img src="' + product.image + '" alt="' + product.alt + '">' +
          '<span class="season-badge season-' + product.season + '">' + product.seasonLabel + '</span>' +
          (product.tag ? '<span class="product-tag ' + product.tagClass + '">' + product.tag + '</span>' : '') +
        '</div>' +
        '<div class="product-body">' +
          '<h3 class="product-title">' +
            '<button type="button" class="product-title-btn" data-open-modal="' + product.id + '">' + product.name + '</button>' +
          '</h3>' +
          '<p class="product-story">' + product.story + '</p>' +
          '<div class="product-specs">' +
            '<span class="spec-chip">' + product.size + '</span>' +
            '<span class="spec-chip">' + product.material + '</span>' +
          '</div>' +
          '<div class="product-price-row">' +
            '<span class="product-price">' + formatCurrency(product.price) + '</span>' +
            '<button type="button" class="detail-link-btn" data-open-modal="' + product.id + '">Meet Your Friend</button>' +
          '</div>' +
          '<div class="product-actions">' +
            '<button type="button" class="btn btn-secondary btn-sm" data-add-cart="' + product.id + '">Add to Cart</button>' +
            '<a href="order.html?product=' + encodeURIComponent(product.id) + '" class="btn btn-primary btn-sm">Order Now</a>' +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }

  /** Render collections.html grid & seasonal filter buttons */
  function initCollectionsPage() {
    var grid = document.getElementById('collections-grid');
    if (!grid) {
      return;
    }

    var filterButtons = document.querySelectorAll('.filter-btn[data-season]');
    var validSeasons = ['all', 'spring', 'summer', 'autumn', 'winter'];
    var params = new URLSearchParams(window.location.search);
    var initialSeason = (params.get('season') || 'all').toLowerCase();
    if (validSeasons.indexOf(initialSeason) === -1) {
      initialSeason = 'all';
    }

    function applyFilter(season) {
      var html = '';
      for (var i = 0; i < PRODUCTS.length; i += 1) {
        if (season === 'all' || PRODUCTS[i].season === season) {
          html += createProductCardHtml(PRODUCTS[i]);
        }
      }
      grid.innerHTML = html;

      for (var j = 0; j < filterButtons.length; j += 1) {
        var btn = filterButtons[j];
        var isMatch = btn.getAttribute('data-season') === season;
        btn.classList.toggle('active', isMatch);
        btn.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
      }
    }

    for (var k = 0; k < filterButtons.length; k += 1) {
      filterButtons[k].addEventListener('click', function () {
        var season = this.getAttribute('data-season');
        applyFilter(season);
      });
    }

    applyFilter(initialSeason);
  }

  /** Open Product Detail Modal with selected product */
  function openProductModal(productId) {
    var modal = document.getElementById('product-modal');
    var product = getProductById(productId);
    if (!modal || !product) {
      return;
    }

    var seasonEl = document.getElementById('modal-product-season');
    var imgEl = document.getElementById('modal-product-image');
    var nameEl = document.getElementById('modal-product-name');
    var priceEl = document.getElementById('modal-product-price');
    var sizeEl = document.getElementById('modal-product-size');
    var materialEl = document.getElementById('modal-product-material');
    var storyEl = document.getElementById('modal-product-story');
    var addBtn = document.getElementById('modal-add-cart-btn');
    var orderBtn = document.getElementById('modal-order-now-btn');

    seasonEl.textContent = product.seasonLabel;
    seasonEl.className = 'season-badge season-' + product.season;
    imgEl.src = product.image;
    imgEl.alt = product.alt;
    nameEl.textContent = product.name;
    priceEl.textContent = formatCurrency(product.price);
    sizeEl.textContent = '尺寸：' + product.size;
    materialEl.textContent = '材質：' + product.material;
    storyEl.textContent = product.meetYourFriend;
    addBtn.setAttribute('data-product-id', product.id);
    orderBtn.setAttribute('href', 'order.html?product=' + encodeURIComponent(product.id));

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');

    var closeBtn = document.getElementById('modal-close-btn');
    if (closeBtn) {
      closeBtn.focus();
    }
  }

  /** Close any open modal */
  function closeModal(modal) {
    if (!modal) {
      return;
    }
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
  }

  /** Initialize Product Detail Modal interactions */
  function initProductModal() {
    var modal = document.getElementById('product-modal');
    if (!modal) {
      return;
    }

    var closeBtn = document.getElementById('modal-close-btn');
    var addBtn = document.getElementById('modal-add-cart-btn');

    if (closeBtn) {
      closeBtn.addEventListener('click', function () {
        closeModal(modal);
      });
    }

    modal.addEventListener('click', function (event) {
      if (event.target === modal) {
        closeModal(modal);
      }
    });

    if (addBtn) {
      addBtn.addEventListener('click', function () {
        var productId = addBtn.getAttribute('data-product-id');
        if (productId) {
          addToCart(productId, true);
        }
      });
    }
  }

  /** Render Cart Modal body content */
  function renderCartModal() {
    var body = document.getElementById('cart-modal-body');
    if (!body) {
      return;
    }

    var cart = getCart();
    if (cart.length === 0) {
      body.innerHTML =
        '<div class="cart-empty-state">' +
          '<p style="font-size: 1.05rem; font-weight: 700; margin-bottom: 0.5rem;">購物車目前是空的</p>' +
          '<p style="color: var(--color-text-muted); margin-bottom: 1.25rem;">到四季動物園挑選幾位療癒夥伴帶回家吧！</p>' +
          '<a href="collections.html" class="btn btn-primary">Shop Now</a>' +
        '</div>';
      return;
    }

    var totals = getCartTotals(cart);
    var giftWrap = getGiftWrapPreference();
    var giftFee = giftWrap ? GIFT_WRAP_FEE : 0;
    var remainingForFree = Math.max(0, FREE_SHIPPING_THRESHOLD - totals.subtotal);

    var itemsHtml = '<div class="order-cart-list">';
    for (var i = 0; i < cart.length; i += 1) {
      var item = cart[i];
      var product = getProductById(item.id);
      if (!product) {
        continue;
      }
      var itemSubtotal = product.price * item.quantity;
      itemsHtml +=
        '<div class="cart-item-row">' +
          '<div class="cart-item-info">' +
            '<img src="' + product.image + '" alt="' + product.alt + '" class="cart-item-thumb">' +
            '<div>' +
              '<div class="cart-item-title">' + product.name + '</div>' +
              '<div class="cart-item-unit">' + formatCurrency(product.price) + ' / 隻</div>' +
            '</div>' +
          '</div>' +
          '<div class="cart-item-controls">' +
            '<div class="qty-group">' +
              '<button type="button" class="qty-btn" data-cart-action="dec" data-product-id="' + product.id + '" aria-label="減少 ' + product.name + ' 數量">−</button>' +
              '<span class="qty-value">' + item.quantity + '</span>' +
              '<button type="button" class="qty-btn" data-cart-action="inc" data-product-id="' + product.id + '" aria-label="增加 ' + product.name + ' 數量">+</button>' +
            '</div>' +
            '<span class="cart-item-subtotal">' + formatCurrency(itemSubtotal) + '</span>' +
            '<button type="button" class="remove-btn" data-cart-action="remove" data-product-id="' + product.id + '">Remove</button>' +
          '</div>' +
        '</div>';
    }
    itemsHtml += '</div>';

    var shippingHint =
      remainingForFree === 0
        ? '已達滿 NT$ 1,200 免運門檻！（超商取貨／宅配皆免運）'
        : '再湊 ' + formatCurrency(remainingForFree) + ' 即可享免運（未滿額：超商 NT$ 60／宅配 NT$ 100）';

    var summaryHtml =
      '<div class="cart-modal-footer">' +
        '<div class="shipping-notice">' + shippingHint + '</div>' +
        '<label class="checkbox-field" for="cart-modal-gift-wrap" style="margin-bottom: 0.9rem;">' +
          '<input type="checkbox" id="cart-modal-gift-wrap"' + (giftWrap ? ' checked' : '') + '>' +
          '<span>預選禮物包裝（+ NT$ 50，含禮物盒與祝福小卡）</span>' +
        '</label>' +
        '<div class="summary-rows">' +
          '<div class="summary-row"><span>商品小計（共 ' + totals.totalQty + ' 件）</span><strong>' + formatCurrency(totals.subtotal) + '</strong></div>' +
          (giftWrap ? '<div class="summary-row"><span>禮物包裝預覽</span><strong>' + formatCurrency(giftFee) + '</strong></div>' : '') +
        '</div>' +
        '<div class="product-actions">' +
          '<button type="button" class="btn btn-outline" id="cart-continue-btn">繼續逛逛</button>' +
          '<a href="order.html" class="btn btn-primary">Checkout</a>' +
        '</div>' +
      '</div>';

    body.innerHTML = itemsHtml + summaryHtml;
  }

  /** Initialize Global Cart Modal */
  function initCartModal() {
    var openBtn = document.getElementById('cart-open-btn');
    var modal = document.getElementById('cart-modal');
    var closeBtn = document.getElementById('cart-close-btn');
    var body = document.getElementById('cart-modal-body');

    if (!openBtn || !modal || !body) {
      return;
    }

    openBtn.addEventListener('click', function () {
      renderCartModal();
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      if (closeBtn) {
        closeBtn.focus();
      }
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', function () {
        closeModal(modal);
      });
    }

    modal.addEventListener('click', function (event) {
      if (event.target === modal) {
        closeModal(modal);
      }
    });

    body.addEventListener('click', function (event) {
      var actionBtn = event.target.closest('[data-cart-action]');
      if (actionBtn) {
        var action = actionBtn.getAttribute('data-cart-action');
        var productId = actionBtn.getAttribute('data-product-id');
        if (action === 'inc') {
          updateCartQuantity(productId, 1);
        } else if (action === 'dec') {
          updateCartQuantity(productId, -1);
        } else if (action === 'remove') {
          removeFromCart(productId);
        }
        return;
      }

      if (event.target.id === 'cart-continue-btn') {
        closeModal(modal);
      }
    });

    body.addEventListener('change', function (event) {
      if (event.target.id === 'cart-modal-gift-wrap') {
        saveGiftWrapPreference(event.target.checked);
        renderCartModal();
        var orderGiftCheckbox = document.getElementById('gift-wrap');
        if (orderGiftCheckbox) {
          orderGiftCheckbox.checked = event.target.checked;
          updateOrderSummary();
        }
      }
    });
  }

  /** Render Step 1 Cart List on order.html */
  function renderOrderPageCart() {
    var listEl = document.getElementById('order-cart-list');
    if (!listEl) {
      return;
    }

    var cart = getCart();
    if (cart.length === 0) {
      listEl.innerHTML =
        '<div class="order-empty-state">' +
          '<span class="order-empty-icon" aria-hidden="true">' +
            '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
              '<path d="M5 11l4-7"></path>' +
              '<path d="M19 11l-4-7"></path>' +
              '<path d="M2 11h20"></path>' +
              '<path d="M3.5 11l1.6 7.4a2 2 0 0 0 2 1.6h9.8a2 2 0 0 0 2-1.6l1.6-7.4"></path>' +
              '<path d="M9 11l1 9"></path>' +
              '<path d="M15 11l-1 9"></path>' +
            '</svg>' +
          '</span>' +
          '<div class="order-empty-copy">' +
            '<p class="order-empty-title">購物車裡還沒有小夥伴！</p>' +
            '<p class="order-empty-desc">快到 <a href="collections.html">Explore the Zoo</a> 挑選一位喜歡的動物朋友吧！</p>' +
          '</div>' +
        '</div>';
      return;
    }

    var html = '';
    for (var i = 0; i < cart.length; i += 1) {
      var item = cart[i];
      var product = getProductById(item.id);
      if (!product) {
        continue;
      }
      var itemSubtotal = product.price * item.quantity;
      html +=
        '<div class="cart-item-row">' +
          '<div class="cart-item-info">' +
            '<img src="' + product.image + '" alt="' + product.alt + '" class="cart-item-thumb">' +
            '<div>' +
              '<div class="cart-item-title">' + product.name + ' <span class="season-badge season-' + product.season + '" style="margin-left: 0.35rem;">' + product.seasonLabel + '</span></div>' +
              '<div class="cart-item-unit">' + product.size + ' · ' + product.material + ' · ' + formatCurrency(product.price) + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="cart-item-controls">' +
            '<div class="qty-group">' +
              '<button type="button" class="qty-btn" data-order-action="dec" data-product-id="' + product.id + '" aria-label="減少 ' + product.name + ' 數量">−</button>' +
              '<span class="qty-value">' + item.quantity + '</span>' +
              '<button type="button" class="qty-btn" data-order-action="inc" data-product-id="' + product.id + '" aria-label="增加 ' + product.name + ' 數量">+</button>' +
            '</div>' +
            '<span class="cart-item-subtotal">' + formatCurrency(itemSubtotal) + '</span>' +
            '<button type="button" class="remove-btn" data-order-action="remove" data-product-id="' + product.id + '">Remove</button>' +
          '</div>' +
        '</div>';
    }
    listEl.innerHTML = html;
  }

  /** Calculate & display Step 3 live totals on order.html */
  function updateOrderSummary() {
    var subtotalEl = document.getElementById('summary-subtotal');
    var giftEl = document.getElementById('summary-gift');
    var shippingEl = document.getElementById('summary-shipping');
    var totalEl = document.getElementById('summary-total');
    var noticeEl = document.getElementById('order-shipping-notice');
    var shippingSelect = document.getElementById('shipping-method');
    var giftCheckbox = document.getElementById('gift-wrap');

    if (!subtotalEl || !giftEl || !shippingEl || !totalEl || !shippingSelect || !giftCheckbox) {
      return { subtotal: 0, giftFee: 0, shippingFee: 0, total: 0 };
    }

    var cart = getCart();
    var totals = getCartTotals(cart);
    var subtotal = totals.subtotal;
    var giftFee = subtotal > 0 && giftCheckbox.checked ? GIFT_WRAP_FEE : 0;
    var method = shippingSelect.value;
    var shippingFee = 0;

    if (subtotal > 0) {
      shippingFee = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : (SHIPPING_RATES[method] || 60);
    }

    var total = subtotal + giftFee + shippingFee;

    subtotalEl.textContent = formatCurrency(subtotal);
    giftEl.textContent = formatCurrency(giftFee);
    shippingEl.textContent = subtotal > 0 && shippingFee === 0 ? 'NT$ 0（免運）' : formatCurrency(shippingFee);
    totalEl.textContent = formatCurrency(total);

    if (noticeEl) {
      if (subtotal === 0) {
        noticeEl.textContent = '商品小計滿 NT$ 1,200 即享免運優惠！';
      } else if (subtotal >= FREE_SHIPPING_THRESHOLD) {
        noticeEl.textContent = '太棒了！本筆訂單已達 NT$ 1,200 免運優惠！';
      } else {
        noticeEl.textContent =
          '目前距離免運門檻還差 ' +
          formatCurrency(FREE_SHIPPING_THRESHOLD - subtotal) +
          '（未滿額運費：超商 NT$ 60／宅配 NT$ 100）';
      }
    }

    return { subtotal: subtotal, giftFee: giftFee, shippingFee: shippingFee, total: total };
  }

  /** Generate mock order number MZ-YYYYMMDD-XXXX */
  function generateOrderId() {
    var now = new Date();
    var yyyy = String(now.getFullYear());
    var mm = String(now.getMonth() + 1).padStart(2, '0');
    var dd = String(now.getDate()).padStart(2, '0');
    var rand = String(Math.floor(1000 + Math.random() * 9000));
    return 'MZ-' + yyyy + mm + dd + '-' + rand;
  }

  /** Copy text to clipboard with fallback */
  function copyTextToClipboard(text, callback) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(
        function () {
          callback(true);
        },
        function () {
          callback(fallbackCopy(text));
        }
      );
      return;
    }
    callback(fallbackCopy(text));
  }

  function fallbackCopy(text) {
    var textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    var ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (err) {
      ok = false;
    }
    document.body.removeChild(textarea);
    return ok;
  }

  /** Initialize 5-Step Order Page */
  function initOrderPage() {
    var orderList = document.getElementById('order-cart-list');
    var orderForm = document.getElementById('order-form');
    if (!orderList || !orderForm) {
      return;
    }

    // Handle ?product=<id> direct Order Now flow
    var params = new URLSearchParams(window.location.search);
    var productParam = params.get('product');
    if (productParam && getProductById(productParam)) {
      var existingCart = getCart();
      var alreadyInCart = false;
      for (var i = 0; i < existingCart.length; i += 1) {
        if (existingCart[i].id === productParam) {
          alreadyInCart = true;
          break;
        }
      }
      if (!alreadyInCart) {
        addToCart(productParam, false);
      }
    }

    // Populate Quick Add select dropdown
    var quickSelect = document.getElementById('quick-add-select');
    var quickBtn = document.getElementById('quick-add-btn');
    if (quickSelect) {
      var optionsHtml = '';
      for (var j = 0; j < PRODUCTS.length; j += 1) {
        var p = PRODUCTS[j];
        optionsHtml +=
          '<option value="' + p.id + '">' +
            p.name + ' — ' + formatCurrency(p.price) + '（' + p.seasonLabel + '）' +
          '</option>';
      }
      quickSelect.innerHTML = optionsHtml;
    }

    if (quickBtn && quickSelect) {
      quickBtn.addEventListener('click', function () {
        if (quickSelect.value) {
          addToCart(quickSelect.value, true);
        }
      });
    }

    // Sync gift wrap preference from Cart Modal
    var giftCheckbox = document.getElementById('gift-wrap');
    if (giftCheckbox) {
      giftCheckbox.checked = getGiftWrapPreference();
      giftCheckbox.addEventListener('change', function () {
        saveGiftWrapPreference(giftCheckbox.checked);
        updateOrderSummary();
      });
    }

    var shippingSelect = document.getElementById('shipping-method');
    var shippingAddressInput = document.getElementById('shipping-address');
    var shippingAddressHint = document.getElementById('shipping-address-hint');

    function syncShippingAddressHint() {
      if (!shippingSelect) {
        return;
      }
      var isDelivery = shippingSelect.value === 'delivery';
      var hintText = isDelivery
        ? '請輸入完整收件地址。'
        : '請輸入超商門市名稱與店號。';
      if (shippingAddressInput) {
        shippingAddressInput.setAttribute('placeholder', hintText);
      }
      if (shippingAddressHint) {
        shippingAddressHint.textContent = hintText;
      }
    }

    if (shippingSelect) {
      syncShippingAddressHint();
      shippingSelect.addEventListener('change', function () {
        syncShippingAddressHint();
        updateOrderSummary();
      });
    }

    // Event delegation for Step 1 quantity & remove controls
    orderList.addEventListener('click', function (event) {
      var btn = event.target.closest('[data-order-action]');
      if (!btn) {
        return;
      }
      var action = btn.getAttribute('data-order-action');
      var productId = btn.getAttribute('data-product-id');
      if (action === 'inc') {
        updateCartQuantity(productId, 1);
      } else if (action === 'dec') {
        updateCartQuantity(productId, -1);
      } else if (action === 'remove') {
        removeFromCart(productId);
      }
    });

    // Render initial state
    renderOrderPageCart();
    updateOrderSummary();

    // Form validation & Step 4 confirmation generation
    var errorBox = document.getElementById('order-error');
    var confirmationBox = document.getElementById('order-confirmation');
    var summaryPre = document.getElementById('confirmation-summary-text');
    var copyBtn = document.getElementById('copy-order-btn');
    var copyFeedback = document.getElementById('copy-feedback');

    orderForm.addEventListener('submit', function (event) {
      event.preventDefault();

      var cart = getCart();
      var nameVal = document.getElementById('customer-name').value.trim();
      var phoneVal = document.getElementById('customer-phone').value.trim();
      var emailVal = document.getElementById('customer-email').value.trim();
      var igVal = document.getElementById('customer-ig').value.trim();
      var shippingMethodVal = shippingSelect.value;
      var addressVal = document.getElementById('shipping-address').value.trim();
      var giftChecked = giftCheckbox ? giftCheckbox.checked : false;
      var notesVal = document.getElementById('order-notes').value.trim();

      var errors = [];
      if (cart.length === 0) {
        errors.push('購物車目前沒有商品，請先於 Step 1 加入至少一項動物夥伴。');
      }
      if (!nameVal) {
        errors.push('請填寫收件人姓名。');
      }
      if (!phoneVal) {
        errors.push('請填寫聯絡電話。');
      }
      if (!emailVal && !igVal) {
        errors.push('Email 或 Instagram 帳號請至少填寫一項，以便確認訂單。');
      }
      if (!addressVal) {
        errors.push('請填寫收件地址或超商門市資訊。');
      }

      if (errors.length > 0) {
        errorBox.innerHTML = errors.join('<br>');
        errorBox.style.display = 'block';
        errorBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }

      errorBox.style.display = 'none';
      errorBox.textContent = '';

      var calc = updateOrderSummary();
      var orderId = generateOrderId();
      var shippingLabel =
        SHIPPING_LABELS[shippingMethodVal] || '7-ELEVEN 超商取貨';

      var lines = [
        '【Meadow Zoo 訂購單摘要】',
        '訂單編號：' + orderId,
        '--------------------------------',
        '訂購商品明細：'
      ];

      for (var k = 0; k < cart.length; k += 1) {
        var prod = getProductById(cart[k].id);
        if (prod) {
          lines.push(
            '- ' +
              prod.name +
              ' × ' +
              cart[k].quantity +
              '（單價 ' +
              formatCurrency(prod.price) +
              '｜小計 ' +
              formatCurrency(prod.price * cart[k].quantity) +
              '）'
          );
        }
      }

      lines.push('--------------------------------');
      lines.push('商品小計：' + formatCurrency(calc.subtotal));
      lines.push('禮物包裝：' + (giftChecked ? '加購（+ NT$ 50）' : '不需要（NT$ 0）'));
      lines.push(
        '配送運費：' +
          shippingLabel +
          ' — ' +
          (calc.shippingFee === 0 ? 'NT$ 0（滿 NT$ 1,200 免運）' : formatCurrency(calc.shippingFee))
      );
      lines.push('訂單總金額：' + formatCurrency(calc.total));
      lines.push('--------------------------------');
      lines.push('收件人：' + nameVal);
      lines.push('聯絡電話：' + phoneVal);
      if (emailVal) {
        lines.push('Email：' + emailVal);
      }
      if (igVal) {
        lines.push('Instagram：' + igVal);
      }
      lines.push('取件門市／地址：' + addressVal);
      if (notesVal) {
        lines.push('訂單備註：' + notesVal);
      }
      lines.push('--------------------------------');
      lines.push('請將此訂單資訊貼給 @meadowzoo.official 完成確認與付款！');

      if (summaryPre) {
        summaryPre.textContent = lines.join('\n');
      }
      if (confirmationBox) {
        confirmationBox.classList.add('is-visible');
        confirmationBox.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      if (copyFeedback) {
        copyFeedback.textContent = '';
      }

      // Clear cart storage & reset badge while preserving confirmation summary on screen
      saveCart([]);
      saveGiftWrapPreference(false);
      if (giftCheckbox) {
        giftCheckbox.checked = false;
      }
      renderOrderPageCart();
      updateOrderSummary();
    });

    if (copyBtn && summaryPre) {
      copyBtn.addEventListener('click', function () {
        var text = summaryPre.textContent || '';
        if (!text) {
          return;
        }
        copyTextToClipboard(text, function (success) {
          if (copyFeedback) {
            copyFeedback.textContent = success
              ? '已成功複製訂單資訊！現在可以前往 Instagram 貼上並傳送給我們。'
              : '複製未成功，請手動選取上方訂單文字複製。';
          }
        });
      });
    }
  }

  /** Global Event Delegation for Product Cards, Modals & Escape Key */
  function initGlobalEvents() {
    document.addEventListener('click', function (event) {
      var modalTrigger = event.target.closest('[data-open-modal]');
      if (modalTrigger) {
        var modalProductId = modalTrigger.getAttribute('data-open-modal');
        openProductModal(modalProductId);
        return;
      }

      var addTrigger = event.target.closest('[data-add-cart]');
      if (addTrigger) {
        var cartProductId = addTrigger.getAttribute('data-add-cart');
        addToCart(cartProductId, true);
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key !== 'Escape') {
        return;
      }
      var openModals = document.querySelectorAll('.modal-backdrop.is-open');
      for (var i = 0; i < openModals.length; i += 1) {
        closeModal(openModals[i]);
      }

      var nav = document.getElementById('primary-nav');
      var toggleBtn = document.getElementById('nav-toggle');
      if (nav && nav.classList.contains('is-open')) {
        nav.classList.remove('is-open');
        if (toggleBtn) {
          toggleBtn.setAttribute('aria-expanded', 'false');
        }
      }
    });
  }

  /** Initialize all site features safely on DOM ready */
  document.addEventListener('DOMContentLoaded', function () {
    updateCartBadge();
    initNavToggle();
    initCollectionsPage();
    initProductModal();
    initCartModal();
    initOrderPage();
    initGlobalEvents();
  });
})();
