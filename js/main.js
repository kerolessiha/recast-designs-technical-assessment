// ==========================
// Local Data (JSON-like)
// ==========================

const DATA_STORE = {
  mainProduct: {
    id: "main-lexic",
    title: "The Lexic Cuf Ring",
    price: 6990,
    currency: "$",
    images: {
      main: "images/main.png",
      thumbs: ["images/lady-1.png", "images/lady-2.png", "images/lady-3.png"],
    },
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    specs:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    stats: [
      { label: "Gold", value: "18k", desc: "Lorem ipsum\ndolor sit amet" },
      { label: "Diamond", value: "2.4c", desc: "Lorem ipsum\ndolor sit amet" },
      { label: "Clarity", value: "92%", desc: "Lorem ipsum\ndolor sit amet" },
    ],
    colors: [
      { id: "c1", image: "images/Ring-color.png" },
      { id: "c2", image: "images/Ring-color.png" },
      { id: "c3", image: "images/Ring-color.png" },
    ],
    sizes: ["5", "5.5", "6", "6.5", "7", "7.5", "8", "8.5"],
  },

  collection: [
    {
      id: "r1",
      name: "First Product Name",
      price: 5900,
      image: "images/Ring-1.png",
    },
    {
      id: "r2",
      name: "Second Product Name",
      price: 5900,
      image: "images/Ring-2.png",
    },
    {
      id: "r3",
      name: "Third Product Name",
      price: 5900,
      image: "images/Ring-3.png",
    },
    {
      id: "r4",
      name: "Fourth Product Name",
      price: 5900,
      image: "images/Ring-4.png",
    },
  ],
};

// ==========================
// Price Helper
// ==========================

class PriceHelper {
  static format(amount, currency = "$") {
    return `${currency}${amount.toLocaleString("en-US")}`;
  }
}

// ==========================
// Cart Manager
// ==========================

class CartManager {
  constructor() {
    this.items = new Map();
  }

  add(product, qty = 1) {
    const existingItem = this.items.get(product.id);
    if (existingItem) {
      existingItem.qty += qty;
    } else {
      this.items.set(product.id, { product, qty });
    }
  }

  increase(id) {
    const item = this.items.get(id);
    if (!item) return;
    item.qty += 1;
  }

  decrease(id) {
    const item = this.items.get(id);
    if (!item) return;
    item.qty -= 1;
    if (item.qty <= 0) this.items.delete(id);
  }

  remove(id) {
    this.items.delete(id);
  }

  getCount() {
    let total = 0;
    for (const { qty } of this.items.values()) {
      total += qty;
    }
    return total;
  }

  getTotal() {
    let sum = 0;
    for (const { product, qty } of this.items.values()) {
      sum += product.price * qty;
    }
    return sum;
  }

  getItems() {
    return Array.from(this.items.values());
  }
}

// ==========================
// UI Manager
// ==========================

class UIManager {
  constructor(elements) {
    this.el = elements;
  }

  renderMainProduct(product) {
    this.el.productTitle.textContent = product.title;
    this.el.productPrice.textContent = PriceHelper.format(
      product.price,
      product.currency,
    );
    this.el.productDesc.textContent = product.description;
    this.el.productSpecs.textContent = product.specs;

    this.el.mainImage.src = product.images.main;
    this.el.mainImage.alt = product.title;

    // thumbs
    this.el.thumbs.innerHTML = "";
    const fragment = document.createDocumentFragment();

    product.images.thumbs.forEach((src, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.dataset.thumb = src;

      const image = document.createElement("img");
      image.src = src;
      image.alt = `thumb ${index + 1}`;
      if (index === 0) image.classList.add("active");

      button.appendChild(image);
      fragment.appendChild(button);
    });

    this.el.thumbs.appendChild(fragment);

    // stats
    this.el.stats.innerHTML = product.stats
      .map(
        (stat) => `
        <div class="stat">
          <p class="stat-label">${stat.label}</p>
          <h3 class="stat-value">${stat.value}</h3>
          <p class="stat-desc">${stat.desc.replace("\n", "<br/>")}</p>
        </div>
      `,
      )
      .join("");

    // colors
    this.el.colors.innerHTML = product.colors
      .map(
        (color, index) => `
        <button class="swatch ${index === 0 ? "active" : ""}" type="button" data-color="${color.id}">
          <img src="${color.image}" alt="color" class="swatch-img" />
        </button>
      `,
      )
      .join("");

    // sizes
    this.el.sizes.innerHTML = product.sizes
      .map(
        (size, index) => `
        <button class="size ${index === 0 ? "active" : ""}" type="button" data-size="${size}">
          ${size}
        </button>
      `,
      )
      .join("");
  }

  renderCollection(products) {
    this.el.collectionGrid.innerHTML = products
      .map(
        (product) => `
      <article class="product-card">
        <img src="${product.image}" alt="${product.name}" />
        <p class="p-name">${product.name}</p>
        <p class="p-price">${PriceHelper.format(product.price)}</p>
        <div class="card-actions">
          <button class="smallBtn" type="button" data-add="${product.id}">
            Add
          </button>
        </div>
      </article>
    `,
      )
      .join("");
  }

  renderCart(cartManager, currency = "$") {
    const items = cartManager.getItems();

    if (items.length === 0) {
      this.el.cartList.innerHTML = `<p style="color:rgba(255,255,255,.7);margin:6px 0;">Your cart is empty.</p>`;
    } else {
      this.el.cartList.innerHTML = items
        .map(
          ({ product, qty }) => `
        <div class="cartItem">
          <img src="${product.image || product.images?.main || ""}" />
          <div class="cartMeta">
            <p class="name">${product.name || product.title}</p>
            <div class="line">
              <button class="qtyBtn" data-dec="${product.id}">-</button>
              <span>Qty: ${qty}</span>
              <button class="qtyBtn" data-inc="${product.id}">+</button>
            </div>
            <div class="line">
              <span>${PriceHelper.format(product.price, currency)}</span>
              <button class="removeBtn" data-remove="${product.id}">
                Remove
              </button>
            </div>
          </div>
        </div>
      `,
        )
        .join("");
    }

    this.el.cartCount.textContent = cartManager.getCount();
    this.el.cartTotal.textContent = PriceHelper.format(
      cartManager.getTotal(),
      currency,
    );
  }

  openCart() {
    this.el.cartDrawer.classList.add("open");
  }

  closeCart() {
    this.el.cartDrawer.classList.remove("open");
  }
}

// ==========================
// Main Controller
// ==========================

class ShopController {
  constructor(data) {
    this.data = data;
    this.cartManager = new CartManager();

    this.selectedOptions = {
      colorId: data.mainProduct.colors[0]?.id || null,
      size: data.mainProduct.sizes[0] || null,
      thumb: data.mainProduct.images.thumbs[0] || data.mainProduct.images.main,
    };

    this.uiManager = new UIManager({
      productTitle: document.getElementById("productTitle"),
      productPrice: document.getElementById("productPrice"),
      productDesc: document.getElementById("productDesc"),
      productSpecs: document.getElementById("productSpecs"),
      mainImage: document.getElementById("mainImage"),
      thumbs: document.getElementById("thumbs"),
      stats: document.getElementById("stats"),
      colors: document.getElementById("colors"),
      sizes: document.getElementById("sizes"),
      addMainToCart: document.getElementById("addMainToCart"),
      collectionGrid: document.getElementById("collectionGrid"),
      cartBtn: document.getElementById("cartBtn"),
      cartDrawer: document.getElementById("cartDrawer"),
      closeCart: document.getElementById("closeCart"),
      cartBackdrop: document.getElementById("cartBackdrop"),
      cartList: document.getElementById("cartList"),
      cartCount: document.getElementById("cartCount"),
      cartTotal: document.getElementById("cartTotal"),
    });
  }

  init() {
    this.uiManager.renderMainProduct(this.data.mainProduct);
    this.uiManager.renderCollection(this.data.collection);
    this.uiManager.renderCart(this.cartManager, this.data.mainProduct.currency);
    this.addEventListeners();
  }

  addEventListeners() {
    // open cart
    this.uiManager.el.cartBtn.addEventListener("click", () =>
      this.uiManager.openCart(),
    );

    this.uiManager.el.closeCart.addEventListener("click", () =>
      this.uiManager.closeCart(),
    );

    this.uiManager.el.cartBackdrop.addEventListener("click", () =>
      this.uiManager.closeCart(),
    );

    // thumbnails
    this.uiManager.el.thumbs.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-thumb]");
      if (!btn) return;
      const src = btn.dataset.thumb;
      this.uiManager.el.mainImage.src = src;
    });

    // add main product
    this.uiManager.el.addMainToCart.addEventListener("click", () => {
      const product = {
        id: `${this.data.mainProduct.id}-${this.selectedOptions.size}`,
        title: this.data.mainProduct.title,
        price: this.data.mainProduct.price,
        image: this.data.mainProduct.images.main,
      };

      this.cartManager.add(product, 1);
      this.uiManager.renderCart(
        this.cartManager,
        this.data.mainProduct.currency,
      );
      this.uiManager.openCart();
    });

    // collection add
    this.uiManager.el.collectionGrid.addEventListener("click", (e) => {
      const addBtn = e.target.closest("[data-add]");
      if (!addBtn) return;

      const id = addBtn.dataset.add;
      const product = this.data.collection.find((p) => p.id === id);
      if (!product) return;

      this.cartManager.add(product, 1);
      this.uiManager.renderCart(
        this.cartManager,
        this.data.mainProduct.currency,
      );
    });

    // cart controls
    this.uiManager.el.cartList.addEventListener("click", (e) => {
      const dec = e.target.closest("[data-dec]");
      const inc = e.target.closest("[data-inc]");
      const rem = e.target.closest("[data-remove]");

      if (dec) {
        this.cartManager.decrease(dec.dataset.dec);
      }

      if (inc) {
        this.cartManager.increase(inc.dataset.inc);
      }

      if (rem) {
        this.cartManager.remove(rem.dataset.remove);
      }

      this.uiManager.renderCart(
        this.cartManager,
        this.data.mainProduct.currency,
      );
    });
  }
}

// ==========================
// Start App
// ==========================

document.addEventListener("DOMContentLoaded", () => {
  const controller = new ShopController(DATA_STORE);
  controller.init();
});
