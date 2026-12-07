
const products = [
  {
    id: 1,
    name: "Maillot Domicile Authentique 26/27 Blanc Homme",
    category: "home",
    price: 105,
    image: "toni1.webp"
  },
  {
    id: 2,
    name: "Maillot Extérieur Authentic Homme Vert 26/27 - Manches Courtes",
    category: "away",
    price: 105,
    image: "toni2.webp"
  },
  {
    id: 3,
    name: "Maillot Extérieur Authentic Homme Vert 26/27 - Manches Longues",
    category: "away",
    price: 105,
    image: "toni5.jpg",
    descriptionKey: "longSleeveDescription",
    badge: "MANCHES LONGUES"
  },
  {
    id: 4,
    name: "Maillot Third Authentic Homme Rose 26/27",
    category: "third",
    price: 105,
    image: "toni3.webp"
  },
  {
    id: 5,
    name: "Maillot Third Authentic Homme Noir 26/27 - Manches Longues",
    category: "third",
    price: 105,
    image: "toni 7.webp"
  },
  {
    id: 6,
    name: "Maillot Extérieur Authentic Homme Bleu 26/27",
    category: "away",
    price: 105,
    image: "toni8.webp"
  },
  {
    id: 7,
    name: "Maillot Domicile Authentique 26/27 Blanc Homme - Manches Longues",
    category: "home",
    price: 105,
    image: "toni9.webp"
  },
  {
    id: 8,
    name: "Maillot Third Authentic Homme Vert et Rose 26/27",
    category: "third",
    price: 105,
    image: "toni10.webp"
  },
  {
    id: 9,
    name: "Maillot Domicile Authentique Homme Blanc 26/27",
    category: "home",
    price: 105,
    image: "toni11.webp"
  }
];

const translations = {
  en: {
    pageTitle: "Madridista Store | Real Madrid Jerseys",
    announcement: "THE 2026/27 COLLECTION IS HERE — HALA MADRID!",
    navHome: "Home",
    navJerseys: "Jerseys",
    navStory: "Our Story",
    bag: "BAG",
    openBag: "Open shopping bag",
    heroEyebrow: "2026 / 2027 COLLECTION",
    heroTitleTop: "WEAR THE",
    heroTitleBottom: "ROYAL WHITE.",
    heroDescription: "More than a jersey. A legacy worn with pride.",
    exploreCollection: "EXPLORE COLLECTION →",
    storyEyebrow: "THE HOME OF MADRIDISTAS",
    storyTitle: "ONE CLUB. ONE PASSION.",
    storyDescription: "Celebrate the spirit of Real Madrid with the latest 2026/27 football jersey collection.",
    storyShopCollection: "Shop Collection",
    whyShopWithUs: "WHY SHOP WITH US?",
    storyBenefits: "Wear your passion with pride. Premium quality, perfect fit. FREE DELIVERY ALL OVER MOROCCO - Cash on Delivery",
    toniEdition: "TONI KROOS EDITION",
    homeJersey: "HOME JERSEY 2026/27",
    awayJersey: "AWAY JERSEY 2026/27",
    thirdJersey: "THIRD JERSEY 2026/27",
    awayPlayerJersey: "AWAY JERSEY — PLAYER EDITION",
    toniHomeAlt: "Toni Kroos Real Madrid 2026/27 home jersey",
    toniAwayAlt: "Toni Kroos Real Madrid 2026/27 away jersey",
    toniThirdAlt: "Toni Kroos Real Madrid 2026/27 third jersey",
    toniAwayEditionAlt: "Toni Kroos Real Madrid 2026/27 away player edition jersey",
    newSeason: "THE NEW SEASON",
    shopCollection: "SHOP THE COLLECTION",
    valverdeJerseys: "VALVERDE JERSEYS →",
    filterAll: "ALL",
    filterHome: "HOME",
    filterAway: "AWAY",
    filterThird: "THIRD",
    bannerEyebrow: "PURE MADRIDISTA SPIRIT",
    bannerTitleTop: "HISTORY IS",
    bannerTitleBottom: "NEVER FINISHED.",
    findJersey: "FIND YOUR JERSEY →",
    disclaimer: "Independent fan-store concept. Not affiliated with Real Madrid CF or adidas.",
    copyright: "© 2026 Madridista Store. All rights reserved.",
    yourBag: "YOUR BAG",
    total: "Total",
    checkout: "CONTINUE TO CHECKOUT",
    demoCheckout: "Demo checkout — no payment is processed.",
    closeBag: "Close bag",
    switchLanguage: "Switch to Arabic",
    languageButton: "العربية",
    selectSize: "Select Size",
    sizeLabel: "Choose size for",
    addToBag: "ADD TO BAG",
    selectSizeAlert: "Please select a jersey size first!",
    customizeOption: "Add Your Name & Number + €15.00",
    yourName: "Your Name",
    yourNumber: "Your Number",
    namePlaceholder: "HAKIM",
    numberPlaceholder: "10",
    nameRequired: "Please enter a name.",
    numberInvalid: "Enter a whole number from 0 to 99.",
    cartName: "Name",
    cartNumber: "Number",
    quantity: "Quantity",
    remove: "REMOVE",
    emptyBagAlert: "Your shopping bag is empty!",
    checkoutAlert: "Demo store: connect a payment provider to enable checkout.",
    categoryHome: "HOME COLLECTION",
    categoryAway: "AWAY COLLECTION",
    categoryThird: "THIRD COLLECTION",
    longSleeveDescription: "Same green color, long sleeve version.",
    missingImageAlt: "Add an authorized product photograph"
  },
  ar: {
    pageTitle: "متجر مدريدستا | قمصان ريال مدريد",
    announcement: "تشكيلة 2026/27 وصلت — هلا مدريد!",
    navHome: "الرئيسية",
    navJerseys: "القمصان",
    navStory: "قصتنا",
    bag: "الحقيبة",
    openBag: "افتح حقيبة التسوق",
    heroEyebrow: "تشكيلة 2026 / 2027",
    heroTitleTop: "ارتدِ",
    heroTitleBottom: "الأبيض الملكي.",
    heroDescription: "أكثر من مجرد قميص. إرثٌ نفخر بارتدائه.",
    exploreCollection: "استكشف التشكيلة ←",
    storyEyebrow: "موطن مشجعي مدريد",
    storyTitle: "نادٍ واحد. شغف واحد.",
    storyDescription: "احتفل بروح ريال مدريد مع أحدث تشكيلة من قمصان كرة القدم لموسم 2026/27.",
    storyShopCollection: "تسوّق التشكيلة",
    whyShopWithUs: "لماذا تتسوق معنا؟",
    storyBenefits: "ارتدِ شغفك بفخر. جودة ممتازة ومقاس مثالي. توصيل مجاني إلى جميع أنحاء المغرب - الدفع عند الاستلام",
    toniEdition: "إصدار توني كروس",
    homeJersey: "القميص الأساسي 2026/27",
    awayJersey: "القميص الاحتياطي 2026/27",
    thirdJersey: "القميص الثالث 2026/27",
    awayPlayerJersey: "القميص الاحتياطي — إصدار اللاعبين",
    toniHomeAlt: "قميص ريال مدريد الأساسي لتوني كروس لموسم 2026/27",
    toniAwayAlt: "قميص ريال مدريد الاحتياطي لتوني كروس لموسم 2026/27",
    toniThirdAlt: "قميص ريال مدريد الثالث لتوني كروس لموسم 2026/27",
    toniAwayEditionAlt: "قميص ريال مدريد الاحتياطي إصدار اللاعبين لتوني كروس لموسم 2026/27",
    newSeason: "الموسم الجديد",
    shopCollection: "تسوّق التشكيلة",
    valverdeJerseys: "قمصان فالفيردي ←",
    filterAll: "الكل",
    filterHome: "أساسي",
    filterAway: "احتياطي",
    filterThird: "الثالث",
    bannerEyebrow: "روح مدريدستا الأصيلة",
    bannerTitleTop: "التاريخ",
    bannerTitleBottom: "لا ينتهي أبداً.",
    findJersey: "اعثر على قميصك ←",
    disclaimer: "متجر مستقل للمشجعين. غير تابع لريال مدريد أو أديداس.",
    copyright: "© 2026 متجر مدريدستا. جميع الحقوق محفوظة.",
    yourBag: "حقيبة التسوق",
    total: "الإجمالي",
    checkout: "المتابعة إلى الدفع",
    demoCheckout: "متجر تجريبي — لا تتم معالجة أي مدفوعات.",
    closeBag: "إغلاق الحقيبة",
    switchLanguage: "التبديل إلى الإنجليزية",
    languageButton: "English",
    selectSize: "اختر المقاس",
    sizeLabel: "اختر المقاس لـ",
    addToBag: "أضف إلى الحقيبة",
    selectSizeAlert: "يرجى اختيار مقاس القميص أولاً!",
    customizeOption: "أضف اسمك ورقمك + €15.00",
    yourName: "اسمك",
    yourNumber: "رقمك",
    namePlaceholder: "HAKIM",
    numberPlaceholder: "10",
    nameRequired: "يرجى إدخال الاسم.",
    numberInvalid: "أدخل رقماً صحيحاً من 0 إلى 99.",
    cartName: "الاسم",
    cartNumber: "الرقم",
    quantity: "الكمية",
    remove: "إزالة",
    emptyBagAlert: "حقيبة التسوق فارغة!",
    checkoutAlert: "متجر تجريبي: اربط مزود دفع لتفعيل إتمام الشراء.",
    categoryHome: "تشكيلة القميص الأساسي",
    categoryAway: "تشكيلة القميص الاحتياطي",
    categoryThird: "تشكيلة القميص الثالث",
    longSleeveDescription: "باللون الأخضر نفسه، بنسخة طويلة الأكمام.",
    missingImageAlt: "أضف صورة منتج معتمدة"
  }
};

const personalizationFee = 15;

const localizedProductNames = {
  en: {
    1: "Maillot Domicile Authentique 26/27 Blanc Homme",
    2: "Maillot Extérieur Authentic Homme Vert 26/27 - Manches Courtes",
    3: "Maillot Extérieur Authentic Homme Vert 26/27 - Manches Longues",
    4: "Maillot Third Authentic Homme Rose 26/27",
    5: "Maillot Third Authentic Homme Noir 26/27 - Manches Longues",
    6: "Maillot Extérieur Authentic Homme Bleu 26/27",
    7: "Maillot Domicile Authentique 26/27 Blanc Homme - Manches Longues",
    8: "Maillot Third Authentic Homme Vert et Rose 26/27",
    9: "Maillot Domicile Authentique Homme Blanc 26/27"
  },
  ar: {
    1: "قميص ريال مدريد الأساسي الأبيض للرجال 26/27",
    2: "قميص ريال مدريد الاحتياطي الأخضر للرجال 26/27 - بأكمام قصيرة",
    3: "قميص ريال مدريد الاحتياطي الأخضر للرجال 26/27 - بأكمام طويلة",
    4: "قميص ريال مدريد الثالث الوردي للرجال 26/27",
    5: "قميص ريال مدريد الثالث الأسود للرجال 26/27 - بأكمام طويلة",
    6: "قميص ريال مدريد الاحتياطي الأزرق للرجال 26/27",
    7: "قميص ريال مدريد الأساسي الأبيض للرجال 26/27 - بأكمام طويلة",
    8: "قميص ريال مدريد الثالث الأخضر والوردي للرجال 26/27",
    9: "قميص ريال مدريد الأساسي الأبيض للرجال 26/27"
  }
};

let currentLanguage = "en";
let currentCategory = "all";
let cart = [];

const productsContainer = document.getElementById("products");

function translatePage() {
  const language = translations[currentLanguage];

  document.documentElement.lang = currentLanguage;
  document.documentElement.dir = currentLanguage === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach(element => {
    element.textContent = language[element.dataset.i18n];
  });

  document.querySelectorAll("[data-i18n-alt]").forEach(image => {
    image.alt = language[image.dataset.i18nAlt];
  });

  document.querySelectorAll("[data-i18n-aria]").forEach(element => {
    element.setAttribute("aria-label", language[element.dataset.i18nAria]);
  });

  document.getElementById("languageButton").textContent = language.languageButton;
  document.getElementById("languageButton").setAttribute("aria-label", language.switchLanguage);
  document.getElementById("closeCart").setAttribute("aria-label", language.closeBag);
  document.getElementById("menuButton").setAttribute(
    "aria-label",
    currentLanguage === "ar" ? "فتح القائمة" : "Open menu"
  );
}

function getProductName(product) {
  return localizedProductNames[currentLanguage][product.id];
}

function displayProducts(category = currentCategory) {
  currentCategory = category;
  productsContainer.innerHTML = "";

  const filtered = category === "all"
    ? products
    : products.filter(p => p.category === category);

  filtered.forEach(product => {
    const card = document.createElement("article");
    card.className = "product-card";

    const image = document.createElement("div");
    image.className = "product-image";

    const img = document.createElement("img");
    img.src = product.image;
    img.alt = currentLanguage === "ar"
      ? `ريال مدريد ${getProductName(product)}`
      : `Real Madrid ${getProductName(product)}`;
    img.loading = "lazy";

    img.onerror = () => {
      img.alt = translations[currentLanguage].missingImageAlt;
      img.style.display = "none";
      image.style.background = "#e8e8e8";
    };

    image.appendChild(img);

    if (product.badge) {
      const badge = document.createElement("span");
      badge.className = "product-badge";
      badge.textContent = product.badge;
      image.appendChild(badge);
    }

    const info = document.createElement("div");
    info.className = "product-info";

    const label = document.createElement("p");
    label.className = "product-category";
    const categoryKey = `category${product.category[0].toUpperCase()}${product.category.slice(1)}`;
    label.textContent = translations[currentLanguage][categoryKey];

    const name = document.createElement("h3");
    name.textContent = getProductName(product);

    let description = null;
    if (product.descriptionKey) {
      description = document.createElement("p");
      description.className = "product-description";
      description.textContent = translations[currentLanguage][product.descriptionKey];
    }

    const price = document.createElement("p");
    price.className = "product-price";
    price.textContent = `€${product.price.toFixed(2)}`;

    const customizeLabel = document.createElement("label");
    customizeLabel.className = "customize-option";

    const customizeCheckbox = document.createElement("input");
    customizeCheckbox.type = "checkbox";

    const customizeText = document.createElement("span");
    customizeText.textContent = translations[currentLanguage].customizeOption;
    customizeLabel.append(customizeCheckbox, customizeText);

    const customizationFields = document.createElement("div");
    customizationFields.className = "customization-fields";
    customizationFields.hidden = true;

    const nameLabel = document.createElement("label");
    nameLabel.textContent = translations[currentLanguage].yourName;
    const nameInput = document.createElement("input");
    nameInput.type = "text";
    nameInput.maxLength = 12;
    nameInput.placeholder = translations[currentLanguage].namePlaceholder;
    nameInput.autocomplete = "off";
    nameLabel.appendChild(nameInput);

    const numberLabel = document.createElement("label");
    numberLabel.textContent = translations[currentLanguage].yourNumber;
    const numberInput = document.createElement("input");
    numberInput.type = "number";
    numberInput.min = "0";
    numberInput.max = "99";
    numberInput.step = "1";
    numberInput.placeholder = translations[currentLanguage].numberPlaceholder;
    numberLabel.appendChild(numberInput);

    customizationFields.append(nameLabel, numberLabel);

    const preview = document.createElement("div");
    preview.className = "jersey-preview";
    preview.hidden = true;
    preview.setAttribute("aria-hidden", "true");

    const previewName = document.createElement("span");
    previewName.className = "jersey-custom-name";
    const previewNumber = document.createElement("span");
    previewNumber.className = "jersey-custom-number";
    preview.append(previewName, previewNumber);
    image.appendChild(preview);

    const updateCustomizationPreview = () => {
      customizationFields.hidden = !customizeCheckbox.checked;
      preview.hidden = !customizeCheckbox.checked ||
        (!nameInput.value.trim() && !numberInput.value);
      previewName.textContent = nameInput.value.trim().toLocaleUpperCase();
      previewNumber.textContent = numberInput.value;
      price.textContent = `€${(product.price + (customizeCheckbox.checked ? personalizationFee : 0)).toFixed(2)}`;
    };

    customizeCheckbox.addEventListener("change", updateCustomizationPreview);
    nameInput.addEventListener("input", updateCustomizationPreview);
    numberInput.addEventListener("input", updateCustomizationPreview);

    const size = document.createElement("select");
    size.setAttribute("aria-label", `${translations[currentLanguage].sizeLabel} ${getProductName(product)}`);

    [translations[currentLanguage].selectSize, "S", "M", "L", "XL", "XXL"].forEach(value => {
      const option = document.createElement("option");
      option.value = value;
      option.textContent = value;
      size.appendChild(option);
    });

    const button = document.createElement("button");
    button.className = "add-button";
    button.textContent = translations[currentLanguage].addToBag;

    button.addEventListener("click", () => {
      if (size.value === translations[currentLanguage].selectSize) {
        alert(translations[currentLanguage].selectSizeAlert);
        return;
      }

      let customization = null;
      if (customizeCheckbox.checked) {
        nameInput.setCustomValidity(
          nameInput.value.trim() ? "" : translations[currentLanguage].nameRequired
        );
        if (!nameInput.reportValidity()) {
          return;
        }

        const number = numberInput.valueAsNumber;
        const validNumber = Number.isInteger(number) && number >= 0 && number <= 99;
        numberInput.setCustomValidity(
          validNumber ? "" : translations[currentLanguage].numberInvalid
        );
        if (!numberInput.reportValidity()) {
          return;
        }

        customization = {
          name: nameInput.value.trim().toLocaleUpperCase(),
          number
        };
      }

      addToCart(product, size.value, customization);
    });

    info.append(label, name);
    if (description) {
      info.appendChild(description);
    }
    info.append(price, customizeLabel, customizationFields, size, button);
    card.append(image, info);
    productsContainer.appendChild(card);
  });
}

function addToCart(product, size, customization) {
  const customizationName = customization ? customization.name : null;
  const customizationNumber = customization ? customization.number : null;
  const existing = cart.find(
    item => item.id === product.id &&
      item.size === size &&
      (item.customizationName || null) === customizationName &&
      (item.customizationNumber ?? null) === customizationNumber
  );

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      ...product,
      size,
      customizationName,
      customizationNumber,
      quantity: 1
    });
  }

  updateCart();
}

function updateCart() {
  const cartItems = document.getElementById("cartItems");
  const cartCount = document.getElementById("cartCount");
  const cartTotal = document.getElementById("cartTotal");

  cartItems.innerHTML = "";

  let total = 0;
  let count = 0;

  cart.forEach((item, index) => {
    const unitPrice = item.price + (item.customizationName ? personalizationFee : 0);
    total += unitPrice * item.quantity;
    count += item.quantity;

    const row = document.createElement("div");
    row.className = "cart-item";

    const details = document.createElement("div");

    const title = document.createElement("strong");
    title.textContent = item.customizationName
      ? `${getProductName(item)} - ${translations[currentLanguage].cartName}: ${item.customizationName}, ${translations[currentLanguage].cartNumber}: ${item.customizationNumber}`
      : getProductName(item);

    const description = document.createElement("p");
    description.textContent = currentLanguage === "ar"
      ? `المقاس: ${item.size} | ${translations.ar.quantity}: ${item.quantity}`
      : `Size: ${item.size} | ${translations.en.quantity}: ${item.quantity}`;

    const amount = document.createElement("p");
    amount.textContent =
      `€${(unitPrice * item.quantity).toFixed(2)}`;

    details.append(title, description, amount);

    const remove = document.createElement("button");
    remove.textContent = translations[currentLanguage].remove;
    remove.addEventListener("click", () => {
      cart.splice(index, 1);
      updateCart();
    });

    row.append(details, remove);
    cartItems.appendChild(row);
  });

  cartCount.textContent = count;
  cartTotal.textContent = `€${total.toFixed(2)}`;
}

// Product filters
document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector(".filter.active")
      ?.classList.remove("active");

    button.classList.add("active");
    displayProducts(button.dataset.filter);
  });
});

document.getElementById("languageButton").addEventListener("click", () => {
  currentLanguage = currentLanguage === "en" ? "ar" : "en";
  translatePage();
  displayProducts(currentCategory);
  updateCart();
});

// Cart controls
const overlay = document.getElementById("cartOverlay");

document.getElementById("cartButton").addEventListener("click", () => {
  overlay.classList.add("open");
});

document.getElementById("closeCart").addEventListener("click", () => {
  overlay.classList.remove("open");
});

overlay.addEventListener("click", event => {
  if (event.target === overlay) {
    overlay.classList.remove("open");
  }
});

// Mobile navigation
document.getElementById("menuButton").addEventListener("click", () => {
  document.getElementById("navigation").classList.toggle("show");
});

document.querySelectorAll("#navigation a").forEach(link => {
  link.addEventListener("click", () => {
    document.getElementById("navigation").classList.remove("show");
  });
});

// Demo checkout
document.getElementById("checkoutButton").addEventListener("click", () => {
  if (cart.length === 0) {
    alert(translations[currentLanguage].emptyBagAlert);
    return;
  }

  alert(translations[currentLanguage].checkoutAlert);
});

// Initial display
translatePage();
displayProducts();
updateCart();