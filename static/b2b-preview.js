var J = Object.defineProperty;
var z = (d, e, t) => e in d ? J(d, e, { enumerable: !0, configurable: !0, writable: !0, value: t }) : d[e] = t;
var u = (d, e, t) => z(d, typeof e != "symbol" ? e + "" : e, t);
const W = "${{amount}}";
function m(d, e) {
  typeof d == "string" && (d = d.replace(".", ""));
  let t = "";
  const i = /\{\{\s*(\w+)\s*\}\}/, a = e || W;
  function s(n, r = 2, o = ",", p = ".") {
    if (isNaN(n) || n == null)
      return 0;
    n = (n / 100).toFixed(r);
    const h = n.split("."), g = h[0].replace(
      /(\d)(?=(\d\d\d)+(?!\d))/g,
      `$1${o}`
    ), v = h[1] ? p + h[1] : "";
    return g + v;
  }
  switch (a.match(i)[1]) {
    case "amount":
      t = s(d, 2);
      break;
    case "amount_no_decimals":
      t = s(d, 0);
      break;
    case "amount_with_comma_separator":
      t = s(d, 2, ".", ",");
      break;
    case "amount_no_decimals_with_comma_separator":
      t = s(d, 0, ".", ",");
      break;
  }
  return a.replace(i, t);
}
var Y = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function K(d) {
  return d && d.__esModule && Object.prototype.hasOwnProperty.call(d, "default") ? d.default : d;
}
var H = { exports: {} };
(function(d) {
  (function(e, t) {
    d.exports ? d.exports = t() : e.log = t();
  })(Y, function() {
    var e = function() {
    }, t = "undefined", i = typeof window !== t && typeof window.navigator !== t && /Trident\/|MSIE /.test(window.navigator.userAgent), a = [
      "trace",
      "debug",
      "info",
      "warn",
      "error"
    ], s = {}, n = null;
    function r(l, b) {
      var c = l[b];
      if (typeof c.bind == "function")
        return c.bind(l);
      try {
        return Function.prototype.bind.call(c, l);
      } catch {
        return function() {
          return Function.prototype.apply.apply(c, [l, arguments]);
        };
      }
    }
    function o() {
      console.log && (console.log.apply ? console.log.apply(console, arguments) : Function.prototype.apply.apply(console.log, [console, arguments])), console.trace && console.trace();
    }
    function p(l) {
      return l === "debug" && (l = "log"), typeof console === t ? !1 : l === "trace" && i ? o : console[l] !== void 0 ? r(console, l) : console.log !== void 0 ? r(console, "log") : e;
    }
    function h() {
      for (var l = this.getLevel(), b = 0; b < a.length; b++) {
        var c = a[b];
        this[c] = b < l ? e : this.methodFactory(c, l, this.name);
      }
      if (this.log = this.debug, typeof console === t && l < this.levels.SILENT)
        return "No console available for logging";
    }
    function g(l) {
      return function() {
        typeof console !== t && (h.call(this), this[l].apply(this, arguments));
      };
    }
    function v(l, b, c) {
      return p(l) || g.apply(this, arguments);
    }
    function _(l, b) {
      var c = this, B, F, L, E = "loglevel";
      typeof l == "string" ? E += ":" + l : typeof l == "symbol" && (E = void 0);
      function N(f) {
        var y = (a[f] || "silent").toUpperCase();
        if (!(typeof window === t || !E)) {
          try {
            window.localStorage[E] = y;
            return;
          } catch {
          }
          try {
            window.document.cookie = encodeURIComponent(E) + "=" + y + ";";
          } catch {
          }
        }
      }
      function V() {
        var f;
        if (!(typeof window === t || !E)) {
          try {
            f = window.localStorage[E];
          } catch {
          }
          if (typeof f === t)
            try {
              var y = window.document.cookie, A = encodeURIComponent(E), U = y.indexOf(A + "=");
              U !== -1 && (f = /^([^;]+)/.exec(
                y.slice(U + A.length + 1)
              )[1]);
            } catch {
            }
          return c.levels[f] === void 0 && (f = void 0), f;
        }
      }
      function j() {
        if (!(typeof window === t || !E)) {
          try {
            window.localStorage.removeItem(E);
          } catch {
          }
          try {
            window.document.cookie = encodeURIComponent(E) + "=; expires=Thu, 01 Jan 1970 00:00:00 UTC";
          } catch {
          }
        }
      }
      function I(f) {
        var y = f;
        if (typeof y == "string" && c.levels[y.toUpperCase()] !== void 0 && (y = c.levels[y.toUpperCase()]), typeof y == "number" && y >= 0 && y <= c.levels.SILENT)
          return y;
        throw new TypeError("log.setLevel() called with invalid level: " + f);
      }
      c.name = l, c.levels = {
        TRACE: 0,
        DEBUG: 1,
        INFO: 2,
        WARN: 3,
        ERROR: 4,
        SILENT: 5
      }, c.methodFactory = b || v, c.getLevel = function() {
        return L ?? F ?? B;
      }, c.setLevel = function(f, y) {
        return L = I(f), y !== !1 && N(L), h.call(c);
      }, c.setDefaultLevel = function(f) {
        F = I(f), V() || c.setLevel(f, !1);
      }, c.resetLevel = function() {
        L = null, j(), h.call(c);
      }, c.enableAll = function(f) {
        c.setLevel(c.levels.TRACE, f);
      }, c.disableAll = function(f) {
        c.setLevel(c.levels.SILENT, f);
      }, c.rebuild = function() {
        if (n !== c && (B = I(n.getLevel())), h.call(c), n === c)
          for (var f in s)
            s[f].rebuild();
      }, B = I(
        n ? n.getLevel() : "WARN"
      );
      var D = V();
      D != null && (L = I(D)), h.call(c);
    }
    n = new _(), n.getLogger = function(b) {
      if (typeof b != "symbol" && typeof b != "string" || b === "")
        throw new TypeError("You must supply a name when creating a logger.");
      var c = s[b];
      return c || (c = s[b] = new _(
        b,
        n.methodFactory
      )), c;
    };
    var C = typeof window !== t ? window.log : void 0;
    return n.noConflict = function() {
      return typeof window !== t && window.log === n && (window.log = C), n;
    }, n.getLoggers = function() {
      return s;
    }, n.default = n, n;
  });
})(H);
var X = H.exports;
const S = /* @__PURE__ */ K(X), P = class P {
  static isInPage(e) {
    return e === document.body ? !1 : document.body.contains(e);
  }
  static debounced(e, t) {
    let i = null;
    return function(...a) {
      i && clearTimeout(i), i = setTimeout(() => {
        t(...a), i = null;
      }, e);
    };
  }
  static isProductFormInstallment(e) {
    let t = e.getAttribute("id");
    return !!(t && (t = t.toLowerCase(), t.indexOf("installment") !== -1 || t.indexOf("instalment") !== -1 || t.indexOf("quick-add") !== -1 || t.indexOf("complementary-") !== -1 || e.className.indexOf("installment") !== -1 || e.className.indexOf("instalment") !== -1 || e.querySelector("shopify-payment-terms") != null));
  }
  static getFormIds(e) {
    let t = new FormData(e), i = t.get("id");
    if (!i && e.elements instanceof HTMLFormControlsCollection) {
      let s = e.id;
      s && (i = s.value);
    }
    const a = t.get("product-id");
    return {
      productId: a ? Number(a) : null,
      variantId: i ? Number(i) : null
    };
  }
  static getFormProperties(e) {
    const t = new FormData(e);
    return Array.from(t.keys()).reduce((i, a) => {
      if (a.indexOf("properties") !== -1) {
        let s = a.indexOf("["), n = a.indexOf("]");
        if (s !== -1 && n !== -1) {
          let r = a.substring(s + 1, n);
          if (i.hasOwnProperty(r)) {
            let o = t.getAll(a);
            i[r] = o[o.length - 1];
          } else
            i[r] = t.get(a);
        }
      }
      return i;
    }, {});
  }
  static findElementContainsText(e, t, i = document) {
    return P.findElementContainsRegex(e, new RegExp(t), i);
  }
  static findElementContainsRegex(e, t, i = document) {
    let a = i.querySelectorAll(e);
    return Array.prototype.filter.call(a, function(s) {
      return t.test(s.textContent);
    });
  }
  // return the amount only without currency symbol
  static trimMoneyFormatAmount(e) {
    let t = e.indexOf("{"), i = e.lastIndexOf("}");
    return t !== -1 && i !== -1 && (e = e.substring(t, i + 1)), e.trim();
  }
  static matchesIncludeParent(e, t) {
    return !!(e && (e.matches(t) || e.closest(t) !== null));
  }
  static onProductFormSubmit(e, t, i, a = ["[data-b2b-submit]", "[data-live-validate]"]) {
    let s = "[type=submit],.product-form__submit,.add_to_cart,.add-to-cart,.product-addToCart,.addToCart,.addtocart-js";
    this.isTheme("Dawn") && (s = s.replace("[type=submit]", "[type=submit]:not(.quick-add__submit)"));
    let n = e.querySelectorAll(a.join(","));
    if (n.length && (i = !1), i) {
      const r = s + ',.shopify-payment-button, [data-shopify="payment-button"]';
      e.addEventListener("click", (o) => {
        o.target && P.matchesIncludeParent(o.target, r) && t(o);
      }, { capture: !0 });
    } else {
      let r = !1;
      for (let o = 0; o < n.length; o++)
        n[o].addEventListener("click", t, { capture: !0 }), r = !0;
      r || S.warn("[b2b] failed to find add to cart button");
    }
  }
  static isTheme(e) {
    if (window.Shopify && window.Shopify.theme) {
      const t = window.Shopify.theme.theme_store_id;
      if (e === "Dawn" && (t === 887 || t === 1368 || t === 1363 || t === 1356 || t === 1431 || t === 1434 || t === 1499 || t === 1500 || t === 1567 || t === 1864 || t === 1841 || t === 1891 || t === 2699) || e === "Expanse" && t === 902 || window.Shopify.theme.name && window.Shopify.theme.name.toLowerCase().indexOf(e.toLowerCase()) !== -1)
        return !0;
    }
    return !1;
  }
  static isThemeEditor() {
    return window.Shopify && window.Shopify.designMode;
  }
  static onThemeSectionEvent(e, t) {
    return document.addEventListener("shopify:section:" + e, t);
  }
  static registerAppBlockPlaceHolder(e, t, i) {
    P.appBlocks.push(() => {
      let a = document.querySelectorAll(e);
      if (a) {
        let s = document.createElement("div");
        s.classList.add("cl-block");
        let n = `<style>
                            .cl-block { padding: 10px;border-radius: 3px;background-color: rgb(55, 167, 220, 1); border: 2px solid #000;margin-bottom: 10px;opacity: 0.75; position: relative; }
                            .cl-block span { font-size:14px; display: block; margin-bottom:5px; }
                            .cl-block a, .cl-block span { color:#fff; }
                            .cl-block a.b2b { font-size:20px;font-weight:bold;line-height: 1;text-shadow: 1px 1px 1px black;text-decoration: none; }
                            .cl-block a.link { font-weight:bold;text-shadow: 1px 1px 1px black; }
                    </style>
                    <span><a class="b2b" href="/admin/apps/b2b-price-tools">${t}</a></span>
                    <span><b>${i}</b></span>`;
        s.innerHTML = n;
        for (let r of a)
          r.appendChild(s);
      }
    });
  }
  static showAppBlockPlaceholders() {
    for (let e of P.appBlocks)
      e();
  }
};
u(P, "appBlocks", []);
let q = P;
const x = {
  PERCENTAGE: 1,
  ABSOLUTE: 2
}, k = class k {
  static calculate(e, t, i) {
    if (t === x.PERCENTAGE) {
      const a = e * i / 100;
      return Math.floor(a * 100 + 1e-9) / 100;
    } else {
      if (t === x.ABSOLUTE)
        return k.toCurrency(i);
      throw new Error(`Unknown discount type: ${t}`);
    }
  }
  static apply(e, t, i) {
    return e - k.calculate(e, t, i);
  }
  static applyAll(e, t) {
    let i = e, a = 0;
    t.forEach((r) => {
      const o = k.calculate(i, r.type, r.amount);
      i -= o, a += o;
    });
    const s = k.toCurrency(Math.max(i, 0)), n = a / e * 100;
    return {
      price: Number(s.toFixed(2)),
      discountAmount: Number(a.toFixed(2)),
      discountPercentage: Number(n.toFixed(2))
    };
  }
  static toCurrency(e) {
    return e;
  }
  static toDiscount(e, t) {
    return e - t;
  }
};
u(k, "TYPES", x), u(k, "priceInCents", !1), u(k, "currencyRate", 1);
let w = k;
const T = {
  productPrice: "data-b2b-price",
  productPriceCompare: "data-b2b-price-compare",
  productPriceComparePercentage: "data-b2b-price-compare-p"
}, $ = {
  // app specific selectors
  productData: "[data-b2b-product-data]",
  customerData: "[data-b2b-customer-data]",
  product: "[data-b2b-product]",
  productPrice: `[${T.productPrice}]`,
  productPriceCompare: `[${T.productPriceCompare}]`,
  productPriceComparePercentage: `[${T.productPriceComparePercentage}]`,
  productPriceLPO: "[data-live-price]",
  productPriceFormatLPO: "[data-live-format]",
  volume: "[data-b2b-volume]",
  bulk: "[data-b2b-bulk]",
  form: "[data-b2b-form]",
  validate: "[data-b2b-validate]",
  // common theme selectors
  productLink: 'a[href*="/products/"]:not(a[href*="/cdn/"])',
  // EXCLUDE: /cdn/ links product image links (used by some theme galleries)
  productForm: 'form[action*="/cart/add"]',
  cartForm: 'form[action="/cart"], form[action$="/cart"], form[action*="/cart?"], form[action="/checkout"], form[action$="/checkout"], form[action*="/checkout?"]',
  shopifySection: ".shopify-section"
}, O = {
  B2B_PRICE_EXCLUDE: "_cl_b2b_price_excl",
  B2B_VALIDATE_MIN: "_cl_b2b_min",
  B2B_VALIDATE_GROUP: "_cl_b2b_group"
};
class Z {
  constructor(e, t) {
    u(this, "productElement");
    u(this, "config");
    u(this, "el");
    // volume discount wrapper element
    u(this, "quantityEl");
    // quantity input element
    u(this, "quantityUI");
    // own quantity UI
    u(this, "settings", {
      radio: !1,
      input: !1,
      priceUpdate: !1,
      priceUpdateTotal: !1,
      // return total price instead of single price
      initialQuantity: 1,
      // pre selected quantity
      title: "",
      // Title of the volume discount table
      // Default template with cells separated by |
      discountHeaders: "Quantity | Price | Discount",
      discountTemplate: "Buy {quantity} | {priceP} | {discountP}"
      //discountTemplate: 'Buy {quantity} | {price} | {compare} | {discount}',
      //discountTemplate: 'Buy {quantity} | {priceP}/piece instead of {compareP}/piece | Save:{discountP}',
    });
    this.productElement = e, this.config = t, this.init();
  }
  init() {
    var e, t;
    if (this.el = this.productElement.el.querySelector($.volume) || void 0, this.el || (this.el = document.querySelector($.volume.replace("]", `="${(e = this.productElement.data) == null ? void 0 : e.id}"]`)) || void 0), this.el) {
      const i = this.el.dataset;
      if (this.settings.radio = "b2bVolumeRadio" in i, this.settings.input = "b2bVolumeInput" in i, this.settings.priceUpdate = "b2bVolumePriceUpdate" in i, this.settings.priceUpdateTotal = "b2bVolumePriceUpdateTotal" in i, i.b2bVolumeTitle && (this.settings.title = i.b2bVolumeTitle), i.b2bVolumeHeaders && (this.settings.discountHeaders = i.b2bVolumeHeaders), i.b2bVolumeTemplate && (this.settings.discountTemplate = i.b2bVolumeTemplate), this.settings.input)
        this.setupQuantityUI();
      else if (((t = this.productElement.form) == null ? void 0 : t.elements) instanceof HTMLFormControlsCollection && (this.quantityEl = this.productElement.form.elements.namedItem("quantity")), !this.quantityEl) {
        const a = "[name=quantity]";
        this.quantityEl = this.productElement.el.querySelector(a) || document.querySelector(a) || void 0;
      }
      this.quantityEl && (this.quantityEl.addEventListener("change", () => {
        const a = new CustomEvent("b2b:product:render", { detail: this.productElement, cancelable: !0, bubbles: !0 });
        this.el.dispatchEvent(a);
      }), this.settings.initialQuantity > 1 && this.setQuantity(this.settings.initialQuantity)), this.settings.radio && this.el.addEventListener("click", (a) => {
        var r, o;
        const n = a.target.closest("tr");
        if (n) {
          const p = parseInt(n.dataset.volumeBreak || "0"), h = (o = (r = this.productElement.discount) == null ? void 0 : r.volume) == null ? void 0 : o.breaks[p];
          this.setQuantity((h == null ? void 0 : h.quantity) || 1);
        }
      });
    }
  }
  getCells() {
    return this.settings.discountTemplate.split("|").map((e) => e.trim());
  }
  generateHeaderRow() {
    const e = this.getCells(), t = this.settings.discountHeaders.split("|").map((a) => a.trim());
    return Array(e.length).fill("").map(
      (a, s) => (
        // Use header if available, otherwise empty string
        t[s] || ""
      )
    ).map((a) => `<th class="cl-b2b-volume__cell">${a}</th>`).join("");
  }
  formatCell(e, t) {
    const i = {
      "{quantity}": "_quantity",
      "{compareP}": "_compare",
      "{compare}": "_compare",
      "{priceP}": "_price",
      "{price}": "_price",
      "{discountP}": "_discount",
      "{discount}": "_discount"
    }, a = e.match(/{[^}]+}/g) || [], s = [...new Set(a.map((o) => i[o]))], n = {
      "{quantity}": t.quantity,
      "{compareP}": m(t.price, this.config.moneyFormat),
      "{compare}": m(t.total, this.config.moneyFormat),
      "{priceP}": m(t.productFinal, this.config.moneyFormat),
      "{price}": m(t.totalFinal, this.config.moneyFormat),
      "{discountP}": t.productSave,
      "{discount}": t.totalSave
    };
    let r = e;
    return Object.entries(n).forEach(([o, p]) => {
      r = r.replace(new RegExp(o, "g"), p);
    }), `<td class="${s.join(" ")}">${r}</td>`;
  }
  formatBreak(e, t) {
    const i = this.calcDiscountVars(e, t), a = this.getCells();
    return t.amount ? a.map(
      (s) => this.formatCell(s, i)
    ).join("") : a.map((s) => s.includes("{discount") || s.includes("{compare") ? '<td class=""></td>' : this.formatCell(s, i)).join("");
  }
  radioBreak(e, t) {
    return `<td class="_radio">
            <input type="radio" name="v_break" value="${e.quantity}" ${t ? "checked" : ""} />
        </td>`;
  }
  render(e) {
    var s;
    if (!this.el) return;
    const t = (s = this.productElement.discount) == null ? void 0 : s.volume;
    let i = this.getQuantity(), a = this.getBreakForQuantity(t, i);
    if (t.breaks.length) {
      const n = this.generateHeaderRow(), r = t.breaks.map(
        (o, p) => `<tr class="cl-b2b-volume__break ${this.settings.radio ? "_select" : ""}" data-volume-break="${p}">
                    ${this.settings.radio ? this.radioBreak(o, o === a) : ""}${this.formatBreak(e, o)}
                </tr>`
      ).join("");
      this.el.innerHTML = `
            <div class="cl-b2b-volume">
                <span class="cl-b2b-volume__title">${this.settings.title}</span>
                <table class="cl-b2b-volume__table">
                    <thead>
                        <tr class="cl-b2b-volume__header">
                            ${this.settings.radio ? "<th></th>" : ""} ${n}
                        </tr>
                    </thead>
                    <tbody>
                       ${r}
                    </tbody>
                </table>
            </div>`, this.quantityUI && this.el.firstElementChild.appendChild(this.quantityUI);
    }
    if (this.settings.priceUpdate) {
      if (a) {
        a = { ...a, quantity: i };
        let n = this.calcDiscountVars(e, a);
        return this.settings.priceUpdateTotal ? n.totalFinal : n.productFinal;
      } else if (this.settings.priceUpdateTotal)
        return e * i;
    }
  }
  getBreakForQuantity(e, t) {
    for (let i = e.breaks.length - 1; i >= 0; i--) {
      let a = e.breaks[i];
      if (t >= a.quantity)
        return a;
    }
  }
  calcDiscountVars(e, t) {
    let i = t.quantity * e, a, s, n, r, o = t.quantity + "+";
    if (t.amount > 0)
      if (a = w.apply(e, t.type, t.amount), n = a * t.quantity, t.type === x.PERCENTAGE)
        s = `${t.amount}%`, r = s;
      else {
        let p = t.amount * 100;
        s = m(p, this.config.moneyFormat), r = m(p * t.quantity, this.config.moneyFormat);
      }
    else
      a = e, s = "", n = i, r = "";
    return a = Math.max(a, 0), n = Math.max(n, 0), { quantity: o, price: e, total: i, productFinal: a, productSave: s, totalFinal: n, totalSave: r };
  }
  setupQuantityUI() {
    var i;
    this.quantityUI = document.createElement("div");
    let e = "", t = (i = this.productElement.form) == null ? void 0 : i.getAttribute("id");
    t && (e = `form=${t}`), this.quantityUI.innerHTML = `<div class="cl-b2b-volume--qty-ui">
                    <span class="cl-b2b-volume--qty-btn" data-qty-update="-">-</span>
                    <input class="cl-b2b-volume--qty-input" name="quantity" ${e} value="1" />
                    <span class="cl-b2b-volume--qty-btn" data-qty-update="+">+</span>
                </div>`, this.quantityUI.querySelectorAll("[data-qty-update]").forEach((a) => a.addEventListener("click", (s) => {
      let r = s.target.getAttribute("data-qty-update"), o = this.getQuantity();
      r === "+" ? o++ : o = Math.max(1, o - 1), this.setQuantity(o);
    })), this.quantityEl = this.quantityUI.querySelector("input");
  }
  getPriceUpdateTotal() {
    return this.settings.priceUpdateTotal;
  }
  getQuantity() {
    var e;
    return parseInt(((e = this.quantityEl) == null ? void 0 : e.value) || "1", 10);
  }
  setQuantity(e) {
    this.quantityEl.value = e.toString() || "1", this.quantityEl.dispatchEvent(new Event("change"));
  }
}
class tt {
  constructor(e, t) {
    u(this, "el");
    // bulk wrapper element
    u(this, "productElement");
    u(this, "config");
    u(this, "variants");
    // full variant data from Shopify
    u(this, "inventoryData", {});
    // store inventory data for each variant
    u(this, "state", {
      quantity: {},
      total: 0
    });
    u(this, "settings", {
      title: "",
      // title for bulk order
      layout: "list",
      stock: !1,
      // show stock info
      outOfStock: !1,
      // hide out of stock
      variantsHide: !1,
      // hide variant pickers
      hideVariantImage: !1,
      // hide variant image
      priceUpdate: !1
      // update main product price with total
    });
    // price update product render trigger with delay (to avoid overwriting input during typing)
    u(this, "triggerProductRender", q.debounced(300, () => {
      const e = this.render;
      this.render = () => {
        if (this.render = e, this.settings.priceUpdate)
          return this.state.total;
      };
      const t = new CustomEvent("b2b:product:render", { detail: this.productElement, cancelable: !0, bubbles: !0 });
      this.el.dispatchEvent(t);
    }));
    var i;
    this.productElement = e, this.config = t, this.el = this.productElement.el.querySelector($.bulk), this.el || (this.el = document.querySelector($.bulk.replace("]", `="${(i = this.productElement.data) == null ? void 0 : i.id}"]`))), this.el && this.init();
  }
  async init() {
    this.parseDataset(), this.parseVariants(), this.parseInventoryData(), this.settings.variantsHide && this.hideVariantPickers(), this.addEventListeners();
  }
  parseDataset() {
    const e = this.el.dataset;
    e.b2bBulkTitle && (this.settings.title = e.b2bBulkTitle), e.b2bBulkLayout && (this.settings.layout = e.b2bBulkLayout), this.settings.stock = "b2bBulkStock" in e, this.settings.outOfStock = "b2bBulkOutOfStock" in e, this.settings.variantsHide = "b2bBulkVariantsHide" in e, this.settings.hideVariantImage = "b2bBulkHideVariantImage" in e, this.settings.priceUpdate = "b2bBulkPriceUpdate" in e;
  }
  parseVariants() {
    const e = this.el.querySelector("[data-b2b-bulk-data]");
    e && (this.variants = JSON.parse(e.textContent), S.debug("Bulk data", this.variants));
  }
  parseInventoryData() {
    const e = this.el.querySelector("[data-b2b-bulk-data-inventory]");
    if (e)
      try {
        this.inventoryData = JSON.parse(e.textContent), S.debug("Inventory data", this.inventoryData);
      } catch (t) {
        S.error("Failed to parse inventory data:", t);
      }
  }
  hideVariantPickers() {
    q.isTheme("Dawn") && document.querySelectorAll("variant-radios, variant-selects").forEach((e) => {
      e.style.display = "none";
    });
  }
  render() {
    if (!(!this.el || !this.variants) && (this.calculatePrices(), this.el.setAttribute("data-b2b-bulk-layout", this.settings.layout), this.el.innerHTML = `
          <div class="cl-b2b-bulk" data-b2b-bulk-layout="${this.settings.layout}">
             <h3 class="cl-b2b-bulk__title">${this.settings.title}</h3>
             <div class="cl-b2b-bulk__variants">${this.renderVariants()}</div>
          </div>
          ${/* show separate total if NOT update of main price */
    this.settings.priceUpdate ? "" : `<div class="cl-b2b-bulk__cart-wrapper">
             <span class="cl-b2b-bulk__total" data-variant-total>Total: ${m(this.state.total, this.config.moneyFormat)}</span>
          </div>`}
        `, this.settings.priceUpdate))
      return this.state.total;
  }
  getTotalQuantity() {
    return this.state.quantity ? Object.values(this.state.quantity).reduce((e, t) => e + t, 0) : 0;
  }
  renderVariants() {
    if (this.settings.layout === "grid" && this.variants.every((i) => !i.option2))
      return this.variants.filter(({ id: i }) => !this.settings.outOfStock || this.inventoryData[i] > 0).map(({ id: i, featured_image: a, title: s, price: n, available: r }) => {
        const o = this.state.quantity[i] || 0, p = m(n * o, this.config.moneyFormat);
        return `
                        <div class="cl-b2b-bulk__variant cl-b2b-bulk__variant--grid ${r ? "" : "cl-b2b-bulk__v_outofstock"}" data-variant-id="${i}">
                            <img class="cl-b2b-bulk__featured_image" src="${(a == null ? void 0 : a.src) || ""}" alt="${(a == null ? void 0 : a.alt) || ""}" />
                            <span class="cl-b2b-bulk__v_title">${s}</span>
                            ${this.settings.stock && this.inventoryData[i] > 0 ? `<span class="cl-b2b-bulk__v_stock">(${this.inventoryData[i]} in stock)</span>` : ""}
                            ${r ? `<div class="cl-b2b-bulk__v_quantity">
                                    <button data-variant-qty-update="-">-</button>
                                    <input type="text" min="0" value="${o}" data-variant-id="${i}"/>
                                    <button data-variant-qty-update="+">+</button>
                                </div>
                                <span class="cl-b2b-bulk__v_price" data-variant-price-total>${p}</span>` : ""}
                        </div>`;
      }).join("");
    if (this.settings.layout === "list")
      return this.variants.filter(({ id: i }) => !this.settings.outOfStock || this.inventoryData[i] > 0).map(({ id: i, featured_image: a, option1: s, option2: n, option3: r, price: o, available: p }) => {
        const h = this.state.quantity[i] || 0, g = m(o * h, this.config.moneyFormat);
        return `
                <div class="cl-b2b-bulk__variant ${p ? "" : "cl-b2b-bulk__v_outofstock"}" data-variant-id="${i}">
                    ${this.settings.hideVariantImage ? "" : `<img class="cl-b2b-bulk__featured_image" src="${(a == null ? void 0 : a.src) || "https://placehold.co/300x300/f5f5f5/c2c2c2?text=No+Image"}" alt="${(a == null ? void 0 : a.alt) || ""}" />`}
                    <span class="cl-b2b-bulk__v_title">${s} ${n ? "/ " + n : ""} ${r ? "/ " + r : ""}</span>
                    <div class="cl-b2b-bulk__v_price-container">
                      <span class="cl-b2b-bulk__v_price" data-variant-price>${m(o, this.config.moneyFormat)}</span>
                      ${this.settings.stock && this.inventoryData[i] > 0 ? `<span class="cl-b2b-bulk__v_stock">(${this.inventoryData[i]} in stock)</span>` : ""}
                    </div>
                    ${p ? `<div class="cl-b2b-bulk__v_quantity">
                            <button data-variant-qty-update="-">-</button>
                            <input type="text" min="0" value="${h}" data-variant-id="${i}"/>
                            <button data-variant-qty-update="+">+</button>
                        </div>
                        <span class="cl-b2b-bulk__v_price" data-variant-price-total>${g}</span>` : ""}
                </div>`;
      }).join("");
    const e = /* @__PURE__ */ new Map();
    this.variants.filter(({ id: i }) => !this.settings.outOfStock || this.inventoryData[i] > 0).forEach(({ id: i, option1: a, option2: s, option3: n, price: r, featured_image: o, available: p }) => {
      e.has(a) || e.set(a, /* @__PURE__ */ new Map());
      const h = n ? `${s} / ${n}` : s || "";
      e.get(a).set(h, { id: i, price: r, featured_image: o, available: p });
    });
    const t = Array.from(new Set(
      this.variants.map((i) => i.option3 ? `${i.option2} / ${i.option3}` : i.option2)
      // fix: Remove "null"
    ));
    return `
        <div class="cl-b2b-bulk__table-wrapper">
            <table class="cl-b2b-bulk__table">
                <thead>
                    <tr class="cl-b2b-bulk__row">
                        <th></th>
                        ${t.map((i) => `<th>${i}</th>`).join("")}  
                    </tr>
                </thead>
                <tbody>
                    ${Array.from(e.entries()).map(([i, a]) => {
      const s = a.values().next().value || null;
      return `
                        <tr class="cl-b2b-bulk__row">
                            <td class="cl-b2b-bulk__option1">
                                <div>
                                    ${s && s.featured_image && s.featured_image.src ? `<img class="cl-b2b-bulk__featured_image" src="${s.featured_image.src}" alt="${s.featured_image.alt || ""}" />` : ""}
                                    ${i}
                                </div>
                            </td>       
                            ${t.map((r) => {
        const o = r ? a.get(r) : void 0;
        if (!o) return "<td></td>";
        const p = this.state.quantity[o.id] || 0;
        return `
                                <td class="cl-b2b-bulk__variant ${!o.available && "cl-b2b-bulk__hide_stock"}">
                                    <div class="cl-b2b-bulk__subvariant ${o.available ? "" : "cl-b2b-bulk__v_outofstock"}" data-variant-id="${o.id}">
                                        <div class="cl-b2b-bulk__v_quantity-container">
                                            <div class="cl-b2b-bulk__v_quantity">
                                                <button data-variant-qty-update="-">-</button>
                                                <input type="text" min="0" value="${p}" data-variant-id="${o.id}" />
                                                <button data-variant-qty-update="+">+</button>
                                            </div>
                                            <span class="cl-b2b-bulk__v_price">${m(o.price, this.config.moneyFormat)}</span>
                                            <div class="cl-b2b-bulk__v_stock">${this.inventoryData[o.id] > 0 ? `(${this.inventoryData[o.id]} in stock)` : ""}</div>
                                        </div>
                                    </div>
                                </td>`;
      }).join("")}
                        </tr>`;
    }).join("")}
                </tbody>
            </table>
        </div>`;
  }
  calculatePrices() {
    var s;
    const e = this.productElement, t = (s = this.productElement.discount) == null ? void 0 : s.volume;
    let i = !1, a = 0;
    ((t == null ? void 0 : t.total) == 1 || (t == null ? void 0 : t.total) == 2) && (i = !0);
    for (let n of this.variants) {
      n._price = n._price || n.price, n.price = n._price, e.priceOptions && !e.priceExl && (n.price += e.priceOptions), n.price = w.apply(n.price, this.productElement.discount.type, this.productElement.discount.amount), e.priceExl && e.priceOptions && (n.price += e.priceOptions);
      let r = this.state.quantity[n.id] || 0;
      if (i)
        a += r;
      else {
        if (t) {
          const o = this.getBreakForQuantity(t, r);
          o && (n.price = w.apply(n.price, o.type, o.amount));
        }
        n.priceTotal = n.price * r;
      }
    }
    if (i) {
      const n = this.getBreakForQuantity(t, a);
      for (let r of this.variants)
        n && (r.price = w.apply(r.price, n.type, n.amount)), r.priceTotal = r.price * (this.state.quantity[r.id] || 0);
    }
    return this.state.total = Object.entries(this.state.quantity).reduce((n, [r]) => {
      const o = this.variants.find((p) => p.id === parseInt(r));
      return n + (o ? o.priceTotal : 0);
    }, 0), i;
  }
  getBreakForQuantity(e, t) {
    for (let i = e.breaks.length - 1; i >= 0; i--) {
      let a = e.breaks[i];
      if (t >= a.quantity)
        return a;
    }
  }
  getVariantById(e) {
    return this.variants.find((t) => t.id === e);
  }
  updateVariantPrice(e) {
    if (!e) return;
    const t = this.el.querySelector(`[data-variant-id="${e.id}"] [data-variant-price]`);
    t && (t.innerHTML = m(e.price, this.config.moneyFormat));
    const i = this.el.querySelector(`[data-variant-id="${e.id}"] [data-variant-price-total]`);
    i && (i.innerHTML = m(e.priceTotal, this.config.moneyFormat));
  }
  updateAllVariantPrices() {
    for (let e of this.variants)
      this.updateVariantPrice(e);
  }
  updateTotalPrice() {
    const e = this.el.querySelector("[data-variant-total]");
    e && (e.innerHTML = `Total: ${m(this.state.total, this.config.moneyFormat)}`), this.settings.priceUpdate && this.triggerProductRender(), this.productElement.validate && this.productElement.validate.render(!0);
  }
  addEventListeners() {
    if (this.el.addEventListener("click", (e) => {
      const t = e.target;
      if (t.matches("[data-variant-qty-update]")) {
        const a = t.parentElement.querySelector("[data-variant-id]"), s = parseInt(a.dataset.variantId);
        let n = this.state.quantity[s] || 0;
        t.dataset.variantQtyUpdate === "+" ? n++ : n = Math.max(0, n - 1), this.state.quantity[s] = n, a.value = n.toString(), this.calculatePrices() ? this.updateAllVariantPrices() : this.updateVariantPrice(this.getVariantById(s)), this.updateTotalPrice();
      }
    }), this.el.addEventListener("input", (e) => {
      const t = e.target;
      if (t.matches("[data-variant-id]")) {
        const i = parseInt(t.dataset.variantId), a = t;
        this.state.quantity[i] = parseInt(a.value, 10) || 0, this.calculatePrices() ? this.updateAllVariantPrices() : this.updateVariantPrice(this.getVariantById(i)), this.updateTotalPrice();
      }
    }), this.el.addEventListener("change", (e) => {
      const t = e.target;
      t.matches('[name="b2b-bulk-layout"]') && (this.settings.layout = t.value, this.render());
    }), this.productElement.form) {
      let e = !1;
      q.onProductFormSubmit(this.productElement.el, async (t) => {
        if (S.debug("submit form", this.productElement.form, t), t.preventDefault(), !(this.productElement.validate && !this.productElement.validate.validate())) {
          if (!e) {
            let i = this.productElement.el.querySelector("[data-live-options]");
            if (i !== null && i.childElementCount > 0) {
              e = !0;
              const a = setTimeout(this.handleBulkCart.bind(this), 200);
              this.productElement.el.addEventListener("options:submit_prevent", () => {
                clearInterval(a);
              }, { once: !0 });
              return;
            }
          }
          e = !1, t.stopImmediatePropagation(), await this.handleBulkCart();
        }
      }, !0);
    }
  }
  async cartAdd(e) {
    return await (await fetch(`${window.Shopify.routes.root}cart/add.js`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(e)
    })).json();
  }
  async handleBulkCart() {
    const e = q.getFormProperties(this.productElement.form), t = Array.from(this.el.querySelectorAll("[data-variant-id]")).map((i) => ({
      id: parseInt(i.dataset.variantId),
      quantity: parseInt(i.value, 10),
      properties: e
    })).filter((i) => i.quantity > 0);
    if (t.length > 0)
      try {
        await this.cartAdd({ items: t }), window.location.href = `${window.Shopify.routes.root}cart`;
      } catch (i) {
        S.error("Failed to add bulk order to cart:", i);
      }
  }
}
class et {
  constructor(e) {
    u(this, "productElement");
    u(this, "validateQuantity");
    u(this, "el");
    // validate wrapper element
    u(this, "quantityEl");
    // quantity input element
    u(this, "valid", !0);
    // current validity state
    u(this, "cartQuantity", 0);
    // current quantity in cart for this group
    u(this, "changed", !1);
    // whether the quantity has been changed (for live mode)
    u(this, "settings", {
      submit: !1,
      live: !1,
      hide: !1,
      textMin: "Minimum order quantity is {min}.",
      textError: "Minimum order quantity required {qty}/{min}. Add {diff} more to proceed."
    });
    var t;
    this.productElement = e, this.validateQuantity = (t = e.discount) == null ? void 0 : t.validate, this.init();
  }
  init() {
    var e, t;
    if (this.el = this.productElement.el.querySelector($.validate) || void 0, this.el || (this.el = document.querySelector($.validate.replace("]", `="${(e = this.productElement.data) == null ? void 0 : e.id}"]`)) || void 0), this.el) {
      const i = this.el.dataset;
      this.settings.submit = "b2bValidateSubmit" in i, this.settings.live = "b2bValidateLive" in i, this.settings.hide = "b2bValidateHide" in i, i.b2bValidateTextMin && (this.settings.textMin = i.b2bValidateTextMin), i.b2bValidateTextError && (this.settings.textError = i.b2bValidateTextError);
    }
    if (((t = this.productElement.form) == null ? void 0 : t.elements) instanceof HTMLFormControlsCollection && (this.quantityEl = this.productElement.form.elements.namedItem("quantity"), this.quantityEl instanceof NodeList && (this.quantityEl = this.quantityEl[0])), !this.quantityEl) {
      const i = "[name=quantity]";
      this.quantityEl = this.productElement.el.querySelector(i) || document.querySelector(i) || void 0;
    }
    this.quantityEl && this.quantityEl.addEventListener("change", () => {
      this.settings.live && this.render(!0);
    }), this.settings.submit && this.productElement.form && q.onProductFormSubmit(this.productElement.el, async (i) => {
      var a;
      this.validate(), this.valid || (i.preventDefault(), i.stopImmediatePropagation(), (a = this.el) == null || a.scrollIntoView({ behavior: "smooth", block: "nearest" }));
    }, !0), this.validateQuantity.group && this.fetchCartQuantity();
  }
  validate() {
    return this.settings.live = !0, this.render(!0), this.valid;
  }
  async fetchCartQuantity() {
    try {
      const e = await fetch(`${window.Shopify.routes.root}cart.js`);
      if (!e.ok)
        return;
      const t = await e.json();
      this.cartQuantity = t.items.filter((i) => {
        var s;
        return ((s = i.properties) != null && s.hasOwnProperty(O.B2B_VALIDATE_GROUP) ? i.properties[O.B2B_VALIDATE_GROUP] : null) === this.validateQuantity.group;
      }).reduce((i, a) => i + a.quantity, 0), S.debug(`cart quantity for group '${this.validateQuantity.group}':`, this.cartQuantity), this.render(), this.el && this.valid && this.settings.hide && (this.el.style.display = "none");
    } catch {
    }
  }
  replacePlaceholders(e, t, i) {
    const a = Math.max(0, i - t);
    return e.replace(/{qty}/g, t.toString()).replace(/{min}/g, i.toString()).replace(/{diff}/g, a.toString());
  }
  render(e = !1) {
    if (!this.el) return;
    e && (this.changed = !0);
    let t = 0;
    this.productElement.bulk ? t = this.productElement.bulk.getTotalQuantity() : this.productElement.volume ? t = this.productElement.volume.getQuantity() : this.quantityEl && (t = parseInt(this.quantityEl.value) || 0);
    const i = t + this.cartQuantity;
    this.valid = i >= this.validateQuantity.min;
    let a = this.replacePlaceholders(this.settings.textMin, i, this.validateQuantity.min), s = "info";
    !this.valid && this.settings.live && this.changed ? (a = this.replacePlaceholders(this.settings.textError, i, this.validateQuantity.min), s = "error") : this.valid && this.settings.live && (s = "valid"), this.el.className = `cl-b2b-validate cl-b2b-validate--${s}`, this.el.innerHTML = `<div class="cl-b2b-validate__message">${a}</div>`;
  }
}
class it {
  static render(e) {
    var a, s, n, r, o, p, h, g;
    let t = ((a = e.data) == null ? void 0 : a.price) || 0, i = null;
    if (e.form) {
      const v = q.getFormIds(e.form);
      v.variantId && (i = (s = e.data) == null ? void 0 : s.variants.find((_) => _.id === v.variantId), i && (t = i.price));
    } else t === 0 && ((n = e.data) == null ? void 0 : n.price_min) === 0 && ((o = (r = e.data) == null ? void 0 : r.variants) != null && o.length) && (t = ((h = (p = e.data) == null ? void 0 : p.variants.find((v) => v.price > 0)) == null ? void 0 : h.price) || 0);
    e.discount && (!i && e.discount.catalog && (i = (g = e.data) == null ? void 0 : g.variants.find((v) => {
      var _;
      return (_ = v.catalog) == null ? void 0 : _.hasOwnProperty(e.discount.catalog);
    })), this.applyDiscount(t, e, i)), e.form && this.integrateDiscountLPO(e), e.renderEvent || (e.el.addEventListener("b2b:product:render", (v) => {
      this.render(e);
    }), e.renderEvent = !0);
  }
  static applyDiscount(e, t, i) {
    var o, p, h, g, v, _, C;
    const a = t;
    if (a.priceOptions && !a.priceExl && (e += a.priceOptions), (o = t.discount) != null && o.catalog) {
      if ((p = i == null ? void 0 : i.catalog) != null && p.hasOwnProperty(t.discount.catalog)) {
        let l = i.catalog[t.discount.catalog];
        t.discount.amount = w.toDiscount(e, l);
      } else
        t.discount.amount = 0;
      t.discount.type = x.ABSOLUTE;
    }
    let s = w.apply(e, t.discount.type, t.discount.amount);
    if (a.priceExl && a.priceOptions && (s += a.priceOptions), window.clB2BTax) {
      let l = window.clB2BTax;
      if (l.deduct && (s = s * 100 / (100 + l.tax), l.textReplace)) {
        let b = q.findElementContainsText("*", l.textReplace.included, t.el);
        if (b.length) {
          let c = b[b.length - 1];
          c.innerText = c.innerText.replace(l.textReplace.included, l.textReplace.excluded);
        }
      }
    }
    if ((h = t.discount) != null && h.volume && t.form) {
      t.volume || (t.volume = new Z(t, this.config));
      let l = t.volume.render(s);
      l && (s = l, t.volume.getPriceUpdateTotal() && t.volume.getQuantity());
    }
    if ((g = t.discount) != null && g.bulk && t.form) {
      t.bulk || (t.bulk = new tt(t, this.config));
      let l = t.bulk.render();
      l && (s = l);
    }
    if ((v = t.discount) != null && v.validate && t.form && (t.validate || (t.validate = new et(t)), t.validate.render(), !t.form.querySelector('input[name="properties[' + O.B2B_VALIDATE_MIN + ']"]'))) {
      const l = document.createElement("input");
      l.type = "hidden", l.name = "properties[" + O.B2B_VALIDATE_MIN + "]", l.value = t.discount.validate.min.toString(), t.form.appendChild(l);
      let b = t.discount.validate.group || Math.random().toString(36).substring(2, 8);
      const c = document.createElement("input");
      c.type = "hidden", c.name = "properties[" + O.B2B_VALIDATE_GROUP + "]", c.value = b, t.form.appendChild(c);
    }
    let n = m(s, this.config.moneyFormat);
    i || (_ = t.data) != null && _.price_varies && this.config.i18n.priceFrom && (n = this.config.i18n.priceFrom + n);
    let r = [];
    if ((C = t.priceEl) != null && C.length) {
      for (let l of t.priceEl) {
        if (l.hasAttribute(T.productPriceCompare)) {
          l.dataset.b2bRendered && (l.innerHTML = ""), r.push(l);
          continue;
        } else if (l.hasAttribute(T.productPriceComparePercentage)) {
          l.dataset.b2bRendered && (l.innerHTML = ""), r.push(l);
          continue;
        }
        l.hasAttribute(T.productPrice) || l.setAttribute(T.productPrice, ""), l.innerHTML = n, l.dataset.b2bFormat = l.textContent, l.dataset.liveFormat && (l.dataset.liveFormat = l.textContent), r.push(l);
      }
      t.priceEl = r;
    }
  }
  static integrateDiscountLPO(e) {
    var t;
    e.lpoEvent || (e.el.addEventListener("options:price", (i) => {
      let a = i.detail.price, s = i.detail.options || 0, n = i.detail.variants || 0;
      n > 0 && (a -= n), e.priceOptions = s, this.applyDiscount(a - s, e);
    }), ((t = e.discount) == null ? void 0 : t.type) == x.PERCENTAGE && e.el.addEventListener("options:pre_render", (i) => {
      let a = i.detail;
      this.applyDiscountLPO(a.config.options, a.price.options, e.discount), e.el.addEventListener("options:rendered", () => {
        this.applyDiscountLPO(a.config.options, a.price.options, null);
      }, { once: !0 });
    }), e.lpoEvent = !0);
  }
  static applyDiscountLPO(e, t, i) {
    var a;
    for (const s of e) {
      if ((a = s.values) != null && a.length)
        for (const n of s.values)
          i ? n.price && !n.priceVariant && (n._priceB2b = n._priceB2b || n.price, n.price = w.apply(n._priceB2b, i.type, i.amount)) : n._priceB2b && (n.price = n._priceB2b, delete n._priceB2b);
      if (t[s.name]) {
        const n = t[s.name];
        i ? (n._priceB2b = n._priceB2b || n.price, n._priceBaseB2b = n._priceBaseB2b || n.priceBase, n.price = w.apply(n._priceB2b, i.type, i.amount), n.priceBase = w.apply(n._priceBaseB2b, i.type, i.amount), n.priceText = m(n.price * 100, this.config.moneyFormat)) : (delete n._priceB2b, delete n._priceBaseB2b);
      }
      s.options && this.applyDiscountLPO(s.options, t, i);
    }
  }
}
u(it, "config");
const R = "v0.13.185", Q = {
  /* PROD */
  JS: `https://cdn.jsdelivr.net/gh/cloudlift-app/cdn@${R}/static/app-options.js`,
  CSS: `https://cdn.jsdelivr.net/gh/cloudlift-app/cdn@${R}/static/app-options.css`
  /* DEBUG
  JS: 'https://js.local.cloudlift.app/app-options.793674e5.js',
  CSS: 'https://js.local.cloudlift.app/app-options.cf37a0a3.css'*/
}, at = {
  "label-color": "#374151",
  "text-color": "#000000",
  "button-color": "#ffffff",
  "button-background-color": "#000000",
  "option-margin": "5px",
  "option-border-radius": "4px"
}, M = "form.", nt = `<form class="cl-b2b-form" novalidate>
        <div class="cl-po--form-header">
            <h2 class="cl-po--form-title" data-b2b-form-title></h2>
            <div class="cl-po--form-content" data-b2b-form-content></div>
        </div>
        <div data-b2b-form-fields></div>
        <button class="cl-po--swatch cl-po--form-submit" type="button" data-b2b-form-submit></button>
     </form>`, st = new Promise((d) => {
  window.addEventListener("cloudlift.options.ready", () => d(!0));
});
class lt {
  constructor(e, t) {
    u(this, "container");
    u(this, "config");
    u(this, "formEl");
    u(this, "titleEl");
    u(this, "contentEl");
    u(this, "fieldsEl");
    u(this, "submitEl");
    u(this, "showedSuccess", !1);
    u(this, "titleSuccess");
    u(this, "contentSuccess");
    u(this, "productOptions");
    // LPO ProductOptions instance reference
    u(this, "styles", { ...at });
    u(this, "ready", !1);
    this.container = e, this.config = t;
  }
  updateConfig(e) {
    e.i18n && this.setupI18n(e.i18n), this.config = { ...this.config, ...e };
  }
  async init() {
    await this.loadLPO(), this.config.i18n && this.setupI18n(this.config.i18n), this.ready = !0, this.container.innerHTML = nt, this.formEl = this.container.querySelector("form"), this.titleEl = this.container.querySelector("[data-b2b-form-title]"), this.contentEl = this.container.querySelector("[data-b2b-form-content]"), this.fieldsEl = this.container.querySelector("[data-b2b-form-fields]"), this.submitEl = this.container.querySelector("[data-b2b-form-submit]"), this.submitEl.addEventListener("click", async (e) => {
      var i, a;
      if (e.preventDefault(), this.productOptions.validate() && this.config.submit) {
        this.submitEl.setAttribute("disabled", "disabled");
        try {
          const s = rt(new FormData(this.formEl));
          delete s._cl_options, (i = window.Shopify) != null && i.locale && (s._locale = window.Shopify.locale), s.country || (s.country = (a = window.Shopify) == null ? void 0 : a.country), await this.config.submit(s) ? (this.titleEl.innerHTML = (this.titleSuccess ?? "").trim() || "Success", this.contentEl.innerHTML = (this.contentSuccess ?? "").trim() || "Form submitted successfully.", this.showedSuccess = !0, this.contentEl.parentElement.style.display = "", this.titleEl.style.display = "", this.contentEl.style.display = "", this.fieldsEl.style.display = "none", this.submitEl.style.display = "none") : alert("please try again");
        } catch (s) {
          console.error(s), alert("submit error - please try again");
        } finally {
          this.submitEl.removeAttribute("disabled");
        }
      }
    });
  }
  async render(e) {
    var i, a;
    const t = this.config.editor ? JSON.parse(JSON.stringify(e.options)) : e.options;
    if (this.productOptions)
      this.productOptions.updateOptions(t);
    else {
      this.fieldsEl || await this.init(), this.applyStyles(e.styles);
      const s = {
        uuid: `b2b-form-${this.config.handle}`,
        // unique identifier
        options: t
        // css: `.cl-b2b-form .cl-po--form-submit { background-color: red; }`, // custom css could be supported in the future
      };
      this.productOptions = new window.Cloudlift.options.lib.ProductOptions(s, {
        api: window.Cloudlift.options.config.api,
        queryParams: { shop: window.Cloudlift.options.config.shop },
        editorMode: this.config.editor,
        // map editor flag
        selector: this.fieldsEl,
        // render the options in this element
        selectorForm: "form",
        // direct parent form
        product: { id: 1e3 },
        errorPrefix: M
        // error translation prefix
      }), (a = (i = this.productOptions._upload) == null ? void 0 : i._fileMeta) != null && a.settings && (this.productOptions._upload._fileMeta.settings.origin = 6);
    }
    this.showedSuccess && ((e.title ?? "").trim() || (e.content ?? "").trim()) && (this.showedSuccess = !1), this.showedSuccess ? (this.titleEl.style.display = "", this.contentEl.style.display = "", this.contentEl.parentElement.style.display = "", this.fieldsEl.style.display = "none", this.submitEl.style.display = "none") : (e.title && (this.titleEl.innerHTML = e.title), this.titleEl.style.display = e.title ? "" : "none", e.content && (this.contentEl.innerHTML = e.content), this.contentEl.style.display = e.content ? "" : "none", this.contentEl.parentElement.style.display = e.title || e.content ? "" : "none", this.fieldsEl.style.display = "", this.submitEl.style.display = ""), this.titleSuccess = e.titleSuccess, this.contentSuccess = e.contentSuccess, this.submitEl.innerHTML = e.button || "Submit";
  }
  applyStyles(e) {
    if (this.styles = { ...this.styles, ...e }, Object.entries(this.styles).forEach(([t, i]) => {
      this.formEl.style.setProperty("--" + t, i);
    }), !this.formEl.style.getPropertyValue("--font-family")) {
      let t = window.getComputedStyle(document.body).fontFamily;
      this.formEl.style.setProperty("--font-family", t);
      let i = document.querySelector("h1,h2,h3,h4");
      if (i) {
        let a = window.getComputedStyle(i).fontFamily;
        a !== t && this.formEl.style.setProperty("--font-family-title", a);
      }
    }
    return this.styles;
  }
  async loadLPO() {
    var e, t, i;
    return (t = (e = window.Cloudlift) == null ? void 0 : e.options) != null && t.lib ? !0 : document.querySelector('script[src*="assets/options.js"]') !== null ? await st : (window.Cloudlift = window.Cloudlift || {}, window.Cloudlift.options = window.Cloudlift.options || {}, window.Cloudlift.options.config || (window.Cloudlift.options.config = {
      setup: !1,
      api: this.config.api,
      shop: (i = window.Shopify) == null ? void 0 : i.shop
      // only available in storefront
    }), new Promise((a) => {
      const s = document.createElement("script");
      s.onload = () => {
        a(!0);
      }, s.src = Q.JS, document.body.appendChild(s);
      const n = document.createElement("link");
      n.rel = "stylesheet", n.href = Q.CSS, document.head.appendChild(n);
    }));
  }
  setupI18n(e) {
    e[M + "valueMissing"] = e[M + "required"], window.Cloudlift.options.lib.Translate.update(e);
  }
}
function rt(d) {
  return Array.from(d.keys()).reduce((e, t) => {
    if (t.indexOf("properties") !== -1) {
      let i = t.indexOf("["), a = t.indexOf("]");
      if (i !== -1 && a !== -1) {
        let s = t.substring(i + 1, a);
        if (e.hasOwnProperty(s)) {
          let n = d.getAll(t);
          e[s] = n[n.length - 1];
        } else
          e[s] = d.get(t);
      }
    }
    return e;
  }, {});
}
export {
  it as B2bProduct,
  lt as FormRenderer
};
