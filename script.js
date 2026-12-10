const PROJECT_ID = "suwvqqbwmlrmdvlwrsqn";
const SUPABASE_URL = "https://" + PROJECT_ID + ".supabase.co";
const SUPABASE_KEY = "sb_publishable_7hIB00iIqNbZkH-3yv2LEw_qnTbzO2A";
  
let cart = [];

const DAMASCUS_AREAS = [
  { group: "مركز دمشق والأحياء القريبة", name: "أبو رمانة", fee: 350 },
  { group: "مركز دمشق والأحياء القريبة", name: "البرامكة", fee: 250 },
  { group: "مركز دمشق والأحياء القريبة", name: "الجسر الأبيض", fee: 350 },
  { group: "مركز دمشق والأحياء القريبة", name: "الحريقة", fee: 200 },
  { group: "مركز دمشق والأحياء القريبة", name: "الحمراء", fee: 350 },
  { group: "مركز دمشق والأحياء القريبة", name: "الدحاديل", fee: 450 },
  { group: "مركز دمشق والأحياء القريبة", name: "الدويلعة", fee: 350 },
  { group: "مركز دمشق والأحياء القريبة", name: "الزبلطاني", fee: 200 },
  { group: "مركز دمشق والأحياء القريبة", name: "الزاهرة", fee: 350 },
  { group: "مركز دمشق والأحياء القريبة", name: "الشعلان", fee: 350 },
  { group: "مركز دمشق والأحياء القريبة", name: "الشيخ سعد", fee: 450 },
  { group: "مركز دمشق والأحياء القريبة", name: "التجارة", fee: 350 },
  { group: "مركز دمشق والأحياء القريبة", name: "التضامن", fee: 450 },
  { group: "مركز دمشق والأحياء القريبة", name: "العباسيين", fee: 350 },
  { group: "مركز دمشق والأحياء القريبة", name: "العدوي", fee: 350 },
  { group: "مركز دمشق والأحياء القريبة", name: "العفيف", fee: 350 },
  { group: "مركز دمشق والأحياء القريبة", name: "الفحامة", fee: 250 },
  { group: "مركز دمشق والأحياء القريبة", name: "المالكي", fee: 350 },
  { group: "مركز دمشق والأحياء القريبة", name: "المزة", fee: 350 },
  { group: "مركز دمشق والأحياء القريبة", name: "مزة 86", fee: 450 },
  { group: "مركز دمشق والأحياء القريبة", name: "المواساة", fee: 350 },
  { group: "مركز دمشق والأحياء القريبة", name: "الميدان", fee: 350 },
  { group: "مركز دمشق والأحياء القريبة", name: "الميسات", fee: 350 },
  { group: "مركز دمشق والأحياء القريبة", name: "باب مصلى", fee: 350 },
  { group: "مركز دمشق والأحياء القريبة", name: "برزة", fee: 350 },
  { group: "مركز دمشق والأحياء القريبة", name: "مساكن برزة", fee: 350 },
  { group: "مركز دمشق والأحياء القريبة", name: "مسبقة الصنع حاميش", fee: 350 },
  { group: "مركز دمشق والأحياء القريبة", name: "جوبر", fee: 500 },
  { group: "مركز دمشق والأحياء القريبة", name: "حي الورود", fee: 450 },
  { group: "مركز دمشق والأحياء القريبة", name: "ركن الدين", fee: 350 },
  { group: "مركز دمشق والأحياء القريبة", name: "ساحة السبع بحرات", fee: 250 },
  { group: "مركز دمشق والأحياء القريبة", name: "ساحة شمدين", fee: 350 },
  { group: "مركز دمشق والأحياء القريبة", name: "ساحة عرنوس", fee: 350 },
  { group: "مركز دمشق والأحياء القريبة", name: "شارع الثورة", fee: 200 },
  { group: "مركز دمشق والأحياء القريبة", name: "شارع بغداد", fee: 200 },
  { group: "مركز دمشق والأحياء القريبة", name: "عين الكرش", fee: 250 },
  { group: "مركز دمشق والأحياء القريبة", name: "كفر سوسة", fee: 350 },
  { group: "مركز دمشق والأحياء القريبة", name: "نهر عيشة", fee: 450 },
  { group: "ضواحي وريف دمشق", name: "أشرفية صحنايا", fee: 650 },
  { group: "ضواحي وريف دمشق", name: "الباردة", fee: 650 },
  { group: "ضواحي وريف دمشق", name: "التل", fee: 500 },
  { group: "ضواحي وريف دمشق", name: "الهامة", fee: 650 },
  { group: "ضواحي وريف دمشق", name: "تاون سنتر", fee: 500 },
  { group: "ضواحي وريف دمشق", name: "جديدة عرطوز", fee: 750 },
  { group: "ضواحي وريف دمشق", name: "جرمانا", fee: 450 },
  { group: "ضواحي وريف دمشق", name: "حرستا", fee: 500 },
  { group: "ضواحي وريف دمشق", name: "داريا", fee: 500 },
  { group: "ضواحي وريف دمشق", name: "دمر", fee: 650 },
  { group: "ضواحي وريف دمشق", name: "مشروع دمر", fee: 650 },
  { group: "ضواحي وريف دمشق", name: "دوما", fee: 500 },
  { group: "ضواحي وريف دمشق", name: "زملكا", fee: 500 },
  { group: "ضواحي وريف دمشق", name: "سقبا", fee: 500 },
  { group: "ضواحي وريف دمشق", name: "صحنايا", fee: 650 },
  { group: "ضواحي وريف دمشق", name: "ضاحية الشام", fee: 500 },
  { group: "ضواحي وريف دمشق", name: "ضاحية قدسيا", fee: 650 },
  { group: "ضواحي وريف دمشق", name: "عربين", fee: 500 },
  { group: "ضواحي وريف دمشق", name: "قدسيا", fee: 650 },
  { group: "ضواحي وريف دمشق", name: "كفر بطنا", fee: 500 },
  { group: "ضواحي وريف دمشق", name: "مساكن الأحرار", fee: 650 },
  { group: "ضواحي وريف دمشق", name: "مسرابا", fee: 500 },
  { group: "ضواحي وريف دمشق", name: "معربا", fee: 500 }
];

function toggleMenu() {
  const menu = document.getElementById('sideMenu');
  if (menu) {
    menu.style.display = menu.style.display === 'block' ? 'none' : 'block';
  }
}

function toggleSearch() {
  const bar = document.getElementById('searchBar');
  if (bar) {
    bar.style.display = bar.style.display === 'block' ? 'none' : 'block';
  }
}

function searchProducts() {
  const query = document.getElementById('searchInput').value.toLowerCase();
  document.querySelectorAll('.card').forEach(card => {
    const title = card.querySelector('h3').innerText.toLowerCase();
    card.style.display = title.includes(query) ? 'block' : 'none';
  });
}

setInterval(() => {
  const s1 = document.getElementById('slide1');
  const s2 = document.getElementById('slide2');
  if (s1 && s2) {
    s1.classList.toggle('active');
    s2.classList.toggle('active');
  }
}, 4000);

window.addEventListener('scroll', () => {
  document.querySelectorAll('.reveal-section').forEach(el => {
    if (el.getBoundingClientRect().top < window.innerHeight - 80) {
      el.classList.add('visible');
    }
  });
});

function toggleCart() {
  const modal = document.getElementById('cartModal');
  if (modal) {
    modal.style.display = modal.style.display === 'flex' ? 'none' : 'flex';
  }
}

function addToCart(name, price, img) {
  const existing = cart.find(item => item.name === name);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ name: name, price: price, img: img, qty: 1 });
  }
  updateCartUI();
  alert("تمت إضافة " + name + " إلى السلة!");
}

function changeQty(index, delta) {
  cart[index].qty += delta;
  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }
  updateCartUI();
}

function removeFromCart(index) {
  cart.splice(index, 1);
  updateCartUI();
}

function normalizeArabic(text) {
  return text.replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').trim();
}

function filterDamascusAreas() {
  const input = document.getElementById('damascus-area-search');
  const dropdown = document.getElementById('damascus-dropdown');
  if (!input || !dropdown) return;

  const query = normalizeArabic(input.value);
  const hiddenArea = document.getElementById('damascus-area');
  const hiddenFee = document.getElementById('damascus-fee-val');
  if (hiddenArea) hiddenArea.value = "";
  if (hiddenFee) hiddenFee.value = "0";
  updateCartUI();

  const matches = DAMASCUS_AREAS.filter(item =>
    normalizeArabic(item.name).includes(query)
  );

  if (matches.length === 0) {
    dropdown.innerHTML = "<div class='area-option-item' style='color:#a83232;'>لا توجد منطقة بهذا الاسم</div>";
  } else {
    let html = "";
    let currentGroup = "";
    matches.forEach(item => {
      if (item.group !== currentGroup) {
        currentGroup = item.group;
        html += "<div class='area-group-title'>" + currentGroup + "</div>";
      }
      html += "<div class='area-option-item' data-name='" + item.name + "' data-fee='" + item.fee + "' onclick='selectDamascusAreaFromEl(this)'>" + item.name + "</div>";
    });
    dropdown.innerHTML = html;
  }
  dropdown.style.display = "block";
}

function selectDamascusArea(name, fee) {
  const searchEl = document.getElementById('damascus-area-search');
  const areaEl = document.getElementById('damascus-area');
  const feeEl = document.getElementById('damascus-fee-val');
  const dropEl = document.getElementById('damascus-dropdown');

  if (searchEl) searchEl.value = name;
  if (areaEl) areaEl.value = name;
  if (feeEl) feeEl.value = fee;
  if (dropEl) dropEl.style.display = "none";
  updateCartUI();
}

function selectDamascusAreaFromEl(el) {
  selectDamascusArea(
    el.getAttribute('data-name'),
    parseInt(el.getAttribute('data-fee') || "0", 10)
  );
}

document.addEventListener('click', function (e) {
  const box = document.getElementById('damascus-box');
  const dropdown = document.getElementById('damascus-dropdown');
  if (box && dropdown && !box.contains(e.target)) {
    dropdown.style.display = "none";
  }
});



function handleCityChange() {
const cityType = document.getElementById('city-type').value;
const damBox = document.getElementById('damascus-box');
const govBox = document.getElementById('gov-shipping-section');
const paymentSelect = document.getElementById('payment-method');
const codOption = paymentSelect ? paymentSelect.querySelector('option[value="cod"]') : null;

if (damBox) damBox.style.display = cityType === "damascus" ? "block" : "none";
if (govBox) govBox.style.display = cityType === "governorates" ? "block" : "none";

// إخفاء وتعطيل الدفع عند الاستلام للمحافظات، وتفعيله لدمشق فقط
if (codOption) {
if (cityType === "governorates") {
codOption.disabled = true;
codOption.style.display = "none";
if (paymentSelect.value === "cod") {
paymentSelect.value = "";
showPaymentInfo();
}
} else {
codOption.disabled = false;
codOption.style.display = "block";
}
}

if (cityType !== "governorates") {
const shipComp = document.getElementById('shipping-company');
if (shipComp) shipComp.value = "";
}
if (cityType !== "damascus") {
const searchEl = document.getElementById('damascus-area-search');
const areaEl = document.getElementById('damascus-area');
const feeEl = document.getElementById('damascus-fee-val');
if (searchEl) searchEl.value = "";
if (areaEl) areaEl.value = "";
if (feeEl) feeEl.value = "0";
}
updateCartUI();
}

function handleCompanyChange() {
  const company = document.getElementById('shipping-company').value;
  const karamBox = document.getElementById('karam-areas');
  const qadmousBox = document.getElementById('qadmous-areas');

  if (karamBox) karamBox.style.display = company === "karam" ? "block" : "none";
  if (qadmousBox) qadmousBox.style.display = company === "qadmous" ? "block" : "none";
  updateCartUI();
}

function getShippingFee() {
  const cityEl = document.getElementById('city-type');
  if (!cityEl) return 0;
  const cityType = cityEl.value;

  if (cityType === "damascus") {
    const feeEl = document.getElementById('damascus-fee-val');
    if (feeEl) {
      return parseInt(feeEl.value || "0", 10);
    }
    const areaSelect = document.getElementById('damascus-area');
    if (areaSelect && areaSelect.selectedIndex > 0) {
      const selectedOption = areaSelect.options[areaSelect.selectedIndex];
      return parseInt(selectedOption.getAttribute('data-fee') || "0", 10);
    }
    return 0;
  }

  if (cityType === "governorates") {
    const companyEl = document.getElementById('shipping-company');
    const company = companyEl ? companyEl.value : "";
    return (company === "karam" || company === "qadmous") ? 200 : 0;
  }

  return 0;
}

function updateCartUI() {
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const countEl = document.getElementById('cart-count');
  if (countEl) countEl.innerText = totalItems;

  const itemsDiv = document.getElementById('cart-items');
  let subtotal = 0;

  if (itemsDiv) {
    if (cart.length === 0) {
      itemsDiv.innerHTML = "السلة فارغة حالياً";
    } else {
      itemsDiv.innerHTML = "";
      cart.forEach((item, index) => {
        const itemTotal = item.price * item.qty;
        subtotal += itemTotal;
        itemsDiv.innerHTML +=
          "<div class='cart-item'>" +
            "<img src='" + item.img + "'>" +
            "<div class='item-info'>" +
              "<b>" + item.name + "</b><br>" +
              "<span style='color:#3d2817;'>" + itemTotal.toLocaleString() + " ليرة سورية جديدة</span>" +
            "</div>" +
            "<div class='qty-controls'>" +
              "<button class='qty-btn' onclick='changeQty(" + index + ", -1)'>-</button>" +
              "<span>" + item.qty + "</span>" +
              "<button class='qty-btn' onclick='changeQty(" + index + ", 1)'>+</button>" +
            "</div>" +
            "<button class='remove-btn' onclick='removeFromCart(" + index + ")'>حذف</button>" +
          "</div>";
      });
    }
  }

  const shippingFee = getShippingFee();
  const shipBanner = document.getElementById('shipping-fee-banner');
  if (shipBanner) {
    if (shippingFee > 0) {
      shipBanner.style.display = "flex";
      shipBanner.innerHTML = "<span>أجور التوصيل / الشحن:</span><b>" + shippingFee.toLocaleString() + " ليرة سورية جديدة</b>";
    } else {
      shipBanner.style.display = "none";
    }
  }

  const subEl = document.getElementById('subtotal-price');
  const totEl = document.getElementById('total-price');
  if (subEl) subEl.innerText = subtotal.toLocaleString();
  if (totEl) totEl.innerText = (subtotal + shippingFee).toLocaleString();
}

function showPaymentInfo() {
  const method = document.getElementById('payment-method').value;
  const infoBox = document.getElementById('payment-info-box');
  const uploadBox = document.getElementById('upload-box');

  if (!method) {
    infoBox.style.display = "none";
    uploadBox.style.display = "none";
    return;
  }
  infoBox.style.display = "block";

  if (method === "cod") {
    infoBox.innerHTML = "الدفع عند الاستلام (كاش): يتم دفع المبلغ كاملاً لمندوب التوصيل.";
    uploadBox.style.display = "none";
  } else if (method === "shamcash") {
    infoBox.innerHTML =
      "<b>امسح باركود شام كاش للتحويل:</b><br>" +
      "<img src='qrpn.png' style='width:150px; height:150px; border:2px solid #c69c53; " +
      "border-radius:10px; margin:8px auto; display:block;'>" +
      "ثم ارفع صورة الإشعار بالأسفل";
    uploadBox.style.display = "block";
  } else if (method === "syriatel") {
    infoBox.innerHTML =
      "حوّل عبر <b>سيريتل كاش</b> للرقم:<br>" +
      "<b dir='ltr'>+963936046596</b><br>" +
      "ثم ارفع صورة الإشعار بالأسفل";
    uploadBox.style.display = "block";
  } else if (method === "mtn") {
    infoBox.innerHTML =
      "حوّل عبر <b>MTN كاش</b> للرقم:<br>" +
      "<b dir='ltr'>+963958253385</b><br>" +
      "ثم ارفع صورة الإشعار بالأسفل";
    uploadBox.style.display = "block";
  } else if (method === "hawala") {
    infoBox.innerHTML =
      "أرسل حوالة <b>(الهرم / الفؤاد)</b> باسم:<br>" +
      "<b>محمد يامن العك</b> | هاتف: <b dir='ltr'>+963958253385</b><br>" +
      "ثم ارفع صورة الإشعار بالأسفل";
    uploadBox.style.display = "block";
  }
}

function previewImage() {
  const fileInput = document.getElementById('receipt-file');
  const preview = document.getElementById('img-preview');
  if (fileInput.files && fileInput.files[0]) {
    preview.src = URL.createObjectURL(fileInput.files[0]);
    preview.style.display = "block";
  }
}

async function sendOrderWithInvoiceImage() {
  if (cart.length === 0) {
    return alert("السلة فارغة!");
  }

  const name = document.getElementById('cust-name').value.trim();
  const phoneCust = document.getElementById('cust-phone').value.trim();
  const cityType = document.getElementById('city-type').value;
  const method = document.getElementById('payment-method').value;
  const methodSelect = document.getElementById('payment-method');
  const methodText = methodSelect.options[methodSelect.selectedIndex].text;
  const fileInput = document.getElementById('receipt-file');

  if (!name || !phoneCust || !cityType || !method) {
    return alert("يرجى تعبئة جميع الحقول المطلوبة!");
  }

  let fullAddress = "";
  let shippingCompName = "توصيل داخلي (دمشق)";


if (cityType === "damascus") {
const damAreaEl = document.getElementById('damascus-area');
const damArea = damAreaEl ? damAreaEl.value.trim() : "";
if (!damArea) {
return alert("يرجى اختيار المنطقة في دمشق من القائمة!");
}
fullAddress = "دمشق - " + damArea;
} else {
    const comp = document.getElementById('shipping-company').value;
    if (!comp) {
      return alert("يرجى اختيار شركة الشحن!");
    }
    const areaId = comp === "karam" ? "karam-areas" : "qadmous-areas";
    const area = document.getElementById(areaId).value;
    if (!area) {
      return alert("يرجى اختيار المنطقة!");
    }
    shippingCompName = comp === "karam" ? "شركة كرم للشحن" : "شركة القدموس للشحن";
    fullAddress = "محافظات - " + area;
  }

  if (method !== "cod" && !fileInput.files.length) {
    return alert("يرجى إرفاق صورة إشعار الدفع أولاً!");
  }

  const btn = document.querySelector('.whatsapp-btn');
  btn.innerText = "جاري تثبيت الطلب وإصدار الفاتورة...";
  btn.disabled = true;

  const orderId = "INV-" + Math.floor(1000 + Math.random() * 9000);
  const today = new Date().toLocaleDateString('ar-SY');
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const shipFee = getShippingFee();
  const finalTotal = subtotal + shipFee;

  let productsList = "";
  cart.forEach((item, i) => {
    const sub = item.price * item.qty;
    productsList +=
      (i + 1) + ". " + item.name + "\n" +
      "   الكمية: " + item.qty + "  |  السعر: " + sub.toLocaleString() + " ليرة سورية جديدة\n";
  });

  try {
       let receiptBase64 = "";
    if (method !== "cod" && fileInput.files.length > 0) {
      receiptBase64 = await new Promise((resolve) => {
        const img = new Image();
        img.onload = () => {
          const maxW = 900;
          const scale = img.width > maxW ? maxW / img.width : 1;
          const canvas = document.createElement('canvas');
          canvas.width = img.width * scale;
          canvas.height = img.height * scale;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL('image/jpeg', 0.75));
        };
        img.src = URL.createObjectURL(fileInput.files[0]);
      });
    }

    const orderData = {
      order_id: orderId,
      customer_name: name,
      customer_phone: phoneCust,
      address: fullAddress,
      shipping_company: shippingCompName,
      payment_method: methodText,
      products: productsList,
      total_amount: finalTotal.toLocaleString() + " ليرة سورية جديدة",
      receipt_image: receiptBase64
    };

    const res1 = await fetch(SUPABASE_URL + "/rest/v1/orders", {
      method: "POST",
      headers: {
        "apikey": SUPABASE_KEY,
        "Authorization": "Bearer " + SUPABASE_KEY,
        "Content-Type": "application/json",
        "Prefer": "return=minimal"
      },
      body: JSON.stringify(orderData)
    });

    if (res1.ok) {
      const customerInvoiceImg = createElegantCustomerInvoice(
        orderId, today, name, phoneCust, fullAddress, shippingCompName, methodText, cart, subtotal, shipFee, finalTotal
      );

      const cartBox = document.querySelector('.cart-box');
      cartBox.style.background = "#faf6f0";
      cartBox.style.border = "2px solid #c69c53";

      cartBox.innerHTML =
        "<div style='text-align:center; padding:24px 16px; " +
        "background:linear-gradient(180deg,#f3ece1 0%,#faf6f0 100%); " +
        "border-radius:15px; border:1.5px solid #c69c53;'>" +
          "<div style='width:68px; height:68px; background:#1e8e3e; color:#fff; " +
          "border:3px solid #c69c53; border-radius:50%; display:flex; " +
          "align-items:center; justify-content:center; margin:0 auto 12px; " +
          "font-size:34px; font-weight:bold;'>✓</div>" +
          "<h2 style='color:#3d2817; font-size:22px; font-weight:800; margin:0 0 8px;'>" +
            "تم استلام طلبك بنجاح!" +
          "</h2>" +
          "<div style='width:60px; height:2px; background:#c69c53; margin:0 auto 12px;'></div>" +
          "<p style='color:#5c3d1e; font-size:14px; line-height:1.6; margin:0 0 10px;'>" +
            "شكراً لاختياركِ <b>Alek Store</b> ✨ وسنتواصل معكِ قريباً عبر الرقم " +
            "<b dir='ltr' style='color:#3d2817;'>" + phoneCust + "</b> لتأكيد الشحن." +
          "</p>" +
          "<p style='color:#c0392b; background:#fdecea; border:1px solid #e6b0aa; " +
          "padding:10px 12px; border-radius:10px; font-size:14px; font-weight:800; " +
          "line-height:1.6; margin:0 0 14px;'>" +
            "⚠️ تنبيه هام: يرجى حفظ نسخة من الفاتورة كصورة والاحتفاظ برقم الفاتورة لتتبع طلبك!" +
          "</p>" +
          "<div style='background:#3d2817; color:#c69c53; border:1.5px solid #c69c53; " +
          "padding:12px; border-radius:12px; margin-bottom:14px;'>" +
            "<span style='display:block; font-size:12px; color:#faf6f0; margin-bottom:3px;'>" +
              "رقم الفاتورة المرجعي (احتفظ به لتتبع طلبك)" +
            "</span>" +
            "<span style='font-size:21px; font-weight:800; letter-spacing:1px;'>" + orderId + "</span>" +
          "</div>" +
          "<a href='" + customerInvoiceImg + "' download='AlekStore_" + orderId + ".png' " +
          "class='save-invoice-pulse' " +
          "style='display:block; width:100%; background:#1e8e3e; color:#ffffff; " +
          "text-decoration:none; padding:14px; border-radius:10px; font-size:16px; " +
          "font-weight:800; margin-bottom:10px; box-sizing:border-box;'>" +
            "📥 حفظ نسخة الفاتورة كصورة" +
          "</a>" +
          "<button onclick='location.reload()' style='width:100%; background:#c69c53; " +
          "color:#3d2817; border:none; padding:12px; border-radius:10px; " +
          "font-family:Cairo,sans-serif; font-size:15px; font-weight:800; cursor:pointer;'>" +
            "متابعة التسوق في المتجر" +
          "</button>" +
        "</div>";
      cart = [];
    } else {
      const errText = await res1.text();
      alert("حدث خطأ في حفظ الطلب: " + errText);
    }
  } catch (error) {
    alert("حدث خطأ أثناء الإرسال: " + error.message);
  } finally {
    btn.innerText = "تأكيد الطلب وإرسال الفاتورة";
    btn.disabled = false;
  }
}

function createElegantCustomerInvoice(orderId, date, name, phone, address, shipComp, payment, items, subtotal, shipFee, finalTotal) {
  const canvas = document.createElement('canvas');
  const w = 750;
  const h = 580 + (items.length * 44);
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  ctx.direction = 'rtl';

  ctx.fillStyle = '#faf6f0';
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = '#3d2817';
  ctx.lineWidth = 6;
  ctx.strokeRect(16, 16, w - 32, h - 32);
  ctx.strokeStyle = '#c69c53';
  ctx.lineWidth = 2;
  ctx.strokeRect(24, 24, w - 48, h - 48);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#3d2817';
  ctx.font = 'bold 32px Arial';
  ctx.fillText('Alek Store', w / 2, 72);
  ctx.fillStyle = '#7a5c43';
  ctx.font = '16px Arial';
  ctx.fillText('Shipping Label & Official Invoice', w / 2, 100);

  ctx.fillStyle = '#3d2817';
  ctx.fillRect(45, 118, w - 90, 40);
  ctx.fillStyle = '#c69c53';
  ctx.font = 'bold 17px Arial';
  ctx.fillText('رقم الفاتورة: ' + orderId + '    |    التاريخ: ' + date, w / 2, 144);

  ctx.fillStyle = '#f3ece1';
  ctx.fillRect(45, 172, w - 90, 155);
  ctx.strokeStyle = '#c69c53';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(45, 172, w - 90, 155);

  ctx.textAlign = 'right';
  ctx.fillStyle = '#3d2817';
  ctx.font = 'bold 16px Arial';
  ctx.fillText('الاسم الثلاثي:  ' + name, w - 62, 200);
  ctx.fillText('رقم الجوال:  ' + phone, w - 62, 228);
  ctx.fillText('الوجهة والعنوان:  ' + address, w - 62, 256);
  ctx.fillText('شركة الشحن:  ' + shipComp, w - 62, 284);
  ctx.fillText('طريقة الدفع:  ' + payment, w - 62, 312);

  let y = 345;
  ctx.fillStyle = '#3d2817';
  ctx.fillRect(45, y, w - 90, 40);
  ctx.fillStyle = '#faf6f0';
  ctx.font = 'bold 16px Arial';
  ctx.fillText('المنتج', w - 62, y + 26);
  ctx.textAlign = 'center';
  ctx.fillText('الكمية', 270, y + 26);
  ctx.textAlign = 'left';
  ctx.fillText('الإجمالي', 62, y + 26);

  y += 40;
  items.forEach(item => {
    const sub = item.price * item.qty;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(45, y, w - 90, 44);
    ctx.strokeStyle = '#d4c5ae';
    ctx.lineWidth = 1;
    ctx.strokeRect(45, y, w - 90, 44);

    ctx.fillStyle = '#1a1a1a';
    ctx.font = 'bold 15px Arial';
    ctx.textAlign = 'right';
    ctx.fillText(item.name, w - 62, y + 28);
    ctx.textAlign = 'center';
    ctx.fillText(item.qty.toString(), 270, y + 28);
    ctx.textAlign = 'left';
    ctx.fillText(sub.toLocaleString() + ' ليرة سورية جديدة', 62, y + 28);
    y += 44;
  });

  y += 28;
  ctx.textAlign = 'right';
  ctx.fillStyle = '#3d2817';
  ctx.font = 'bold 16px Arial';
  ctx.fillText('مجموع المنتجات:  ' + subtotal.toLocaleString() + ' ليرة سورية جديدة', w - 62, y);
  ctx.fillText('أجور التوصيل / الشحن:  ' + (shipFee > 0 ? shipFee.toLocaleString() + ' ليرة سورية جديدة' : 'غير محدد'), w - 62, y + 30);

  ctx.fillStyle = '#3d2817';
  ctx.fillRect(45, y + 48, w - 90, 46);
  ctx.fillStyle = '#c69c53';
  ctx.font = 'bold 20px Arial';
  ctx.textAlign = 'center';
  ctx.fillText('المجموع الإجمالي النهائي:  ' + finalTotal.toLocaleString() + ' ليرة سورية جديدة', w / 2, y + 78);

  ctx.fillStyle = '#7a5c43';
  ctx.font = '14px Arial';
  ctx.fillText('شكراً لتسوقكم من Alek Store - وثيقة رسمية لتأكيد طلبكم', w / 2, y + 122);

  return canvas.toDataURL('image/png');
}

function selectBraceletColor(cardId, sliderId, imgIndex, colorName, imgFile, btnEl) {
  const card = document.getElementById(cardId);
  const slider = document.getElementById(sliderId);
  card.querySelectorAll('.swatch').forEach(btn => btn.classList.remove('active'));
  btnEl.classList.add('active');
  card.querySelector('.selected-color-lbl').innerText = colorName;
  card.dataset.color = colorName;
  card.dataset.img = imgFile;

  if (slider) {
    const imgs = slider.querySelectorAll('img');
    imgs.forEach((img, idx) => {
      img.style.display = idx === imgIndex ? 'block' : 'none';
    });
  }
}

function selectBraceletType(cardId, typeName, price, btnEl) {
  const card = document.getElementById(cardId);
  card.querySelectorAll('.type-pill').forEach(btn => btn.classList.remove('active'));
  btnEl.classList.add('active');
  card.dataset.type = typeName;
  card.dataset.price = price;
  card.querySelector('.price-val').innerText = price.toLocaleString();
}

function addBraceletToCart(cardId, baseName) {
  const card = document.getElementById(cardId);
  const color = card.dataset.color || "";
  const type = card.dataset.type || "";
  const price = parseInt(card.dataset.price, 10);
  const img = card.dataset.img;
  const fullName = baseName + " (" + color + (type ? " - " + type : "") + ")";
  addToCart(fullName, price, img);
}

function moveSlider(sliderId, direction) {
  const slider = document.getElementById(sliderId);
  if (!slider) return;
  const imgs = slider.querySelectorAll('img');
  if (imgs.length === 0) return;

  let current = 0;
  imgs.forEach((img, idx) => {
    if (getComputedStyle(img).display !== 'none') current = idx;
  });

  let next = (current + direction + imgs.length) % imgs.length;
  imgs.forEach((img, idx) => {
    img.style.display = idx === next ? 'block' : 'none';
  });
}

function openTrackModal() {
  let modal = document.getElementById('trackOrderModal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'trackOrderModal';
    modal.style.cssText =
      "position:fixed; inset:0; background:rgba(0,0,0,0.65); z-index:9999; " +
      "display:flex; justify-content:center; align-items:center; padding:15px;";
    modal.innerHTML =
      "<div style='background:#faf6f0; border:2px solid #c69c53; border-radius:16px; " +
      "padding:24px; max-width:400px; width:100%; text-align:center; position:relative; " +
      "font-family:Cairo,sans-serif; box-shadow:0 10px 30px rgba(0,0,0,0.3);'>" +
        "<button onclick=\"document.getElementById('trackOrderModal').style.display='none'\" " +
        "style='position:absolute; top:12px; left:14px; background:none; border:none; " +
        "font-size:22px; color:#3d2817; cursor:pointer; font-weight:bold;'>×</button>" +
        "<div style='font-size:34px; margin-bottom:6px;'>🚚</div>" +
        "<h3 style='color:#3d2817; margin:0 0 6px; font-size:20px;'>تتبع حالة طلبك</h3>" +
        "<p style='color:#7a5c43; font-size:13px; margin:0 0 14px;'>" +
          "أدخل رقم الفاتورة الموجود في أعلى فاتورتك (مثال: INV-7730)" +
        "</p>" +
        "<input id='trackInputId' type='text' placeholder='INV-XXXX' " +
        "style='width:100%; padding:11px; border:1.5px solid #c69c53; border-radius:10px; " +
        "text-align:center; font-size:16px; font-weight:bold; margin-bottom:12px; box-sizing:border-box;'>" +
        "<button onclick='fetchOrderStatusUI()' " +
        "style='width:100%; background:#3d2817; color:#c69c53; border:none; padding:12px; " +
        "border-radius:10px; font-family:Cairo,sans-serif; font-size:15px; font-weight:800; cursor:pointer;'>" +
          "🔍 استعلام عن الطلب" +
        "</button>" +
        "<div id='trackResultBox' style='margin-top:15px;'></div>" +
      "</div>";
    document.body.appendChild(modal);
  }
  document.getElementById('trackResultBox').innerHTML = "";
  document.getElementById('trackInputId').value = "";
  modal.style.display = 'flex';
}

async function fetchOrderStatusUI() {
  const input = document.getElementById('trackInputId').value.trim().toUpperCase();
  const resBox = document.getElementById('trackResultBox');
  if (!input) {
    resBox.innerHTML = "<p style='color:#a83232; font-weight:bold;'>يرجى إدخال رقم الفاتورة أولاً</p>";
    return;
  }
  resBox.innerHTML = "<p style='color:#7a5c43;'>جاري البحث عن طلبك...</p>";

  try {
    const res = await fetch(
      SUPABASE_URL + "/rest/v1/orders?order_id=eq." + encodeURIComponent(input) + "&select=*",
      {
        headers: {
          "apikey": SUPABASE_KEY,
          "Authorization": "Bearer " + SUPABASE_KEY
        }
      }
    );
    const data = await res.json();
    if (data && data.length > 0) {
      const o = data[0];
      resBox.innerHTML =
        "<div style='background:#f3ece1; border:1.5px solid #c69c53; border-radius:12px; padding:14px; text-align:right;'>" +
          "<div style='background:#3d2817; color:#c69c53; padding:8px; border-radius:8px; text-align:center; font-weight:bold; margin-bottom:10px;'>" +
            o.status +
          "</div>" +
          "<p style='margin:4px 0; font-size:13px;'><b>رقم الفاتورة:</b> " + o.order_id + "</p>" +
          "<p style='margin:4px 0; font-size:13px;'><b>المستلم:</b> " + o.customer_name + "</p>" +
          "<p style='margin:4px 0; font-size:13px;'><b>الوجهة:</b> " + o.address + "</p>" +
          "<p style='margin:4px 0; font-size:13px;'><b>الإجمالي:</b> " + o.total_amount + "</p>" +
        "</div>";
    } else {
      resBox.innerHTML = "<p style='color:#a83232; font-weight:bold;'>❌ رقم الفاتورة غير موجود، تأكد من الرقم.</p>";
    }
  } catch (e) {
    resBox.innerHTML = "<p style='color:#a83232;'>حدث خطأ أثناء الاتصال، حاول مجدداً.</p>";
  }
}

document.addEventListener('click', function (e) {
  if (e.target.closest('.slide-nav-btn')) return;

  const box = e.target.closest('.card-slider-box');
  if (box) {
    const imgs = box.querySelectorAll('img');
    let activeSrc = '';
    imgs.forEach(img => {
      if (getComputedStyle(img).display !== 'none') {
        activeSrc = img.src;
      }
    });
    if (!activeSrc && imgs.length > 0) activeSrc = imgs[0].src;

    if (activeSrc) {
      let zoomModal = document.getElementById('imageZoomModal');
      if (!zoomModal) {
        zoomModal = document.createElement('div');
        zoomModal.id = 'imageZoomModal';
        zoomModal.style.cssText =
          "position:fixed; inset:0; background:rgba(0,0,0,0.9); z-index:99999; " +
          "display:flex; justify-content:center; align-items:center; padding:16px; cursor:zoom-out;";
        zoomModal.onclick = function () {
          zoomModal.style.display = 'none';
        };
        zoomModal.innerHTML =
          "<button type='button' style='position:absolute; top:18px; right:20px; background:#3d2817; " +
          "color:#c69c53; border:2px solid #c69c53; width:40px; height:40px; border-radius:50%; " +
          "font-size:24px; font-weight:bold; cursor:pointer; z-index:2;'>×</button>" +
          "<img id='zoomedProductImg' style='max-width:95%; max-height:86vh; border-radius:14px; " +
          "border:2px solid #c69c53; object-fit:contain; box-shadow:0 10px 30px rgba(0,0,0,0.6);'>";
        document.body.appendChild(zoomModal);
      }
      document.getElementById('zoomedProductImg').src = activeSrc;
      zoomModal.style.display = 'flex';
    }
  }
});

function startAutoCarousels() {
  document.querySelectorAll('.bracelets-grid').forEach(grid => {
    grid.style.setProperty('scroll-behavior', 'auto', 'important');
    let paused = false;
    let direction = -1;

    grid.addEventListener('touchstart', () => { paused = true; }, { passive: true });
    grid.addEventListener('touchend', () => {
      setTimeout(() => { paused = false; }, 2000);
    }, { passive: true });
    grid.addEventListener('mouseenter', () => { paused = true; });
    grid.addEventListener('mouseleave', () => { paused = false; });

    setInterval(() => {
      if (paused || grid.scrollWidth <= grid.clientWidth + 2) return;
      const oldPos = grid.scrollLeft;
      grid.scrollLeft += direction;
      if (Math.abs(grid.scrollLeft - oldPos) < 0.5) {
        direction = -direction;
        grid.scrollLeft += direction;
      }
    }, 25);
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', startAutoCarousels);
} else {
  startAutoCarousels();
}
function filterLiberationOffers() {
document.querySelectorAll('.card').forEach(card => {
card.style.display = card.classList.contains('on-sale') ? '' : 'none';
});
document.querySelectorAll('section.bracelets-section').forEach(sec => {
const hasOffer = sec.querySelector('.card.on-sale');
sec.style.display = hasOffer ? '' : 'none';
});
const bar = document.getElementById('offers-filter-bar');
if (bar) bar.style.display = 'flex';
const target = document.querySelector('.card.on-sale');
if (target) target.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function resetLiberationOffers() {
document.querySelectorAll('.card').forEach(card => card.style.display = '');
document.querySelectorAll('section.bracelets-section').forEach(sec => sec.style.display = '');
const bar = document.getElementById('offers-filter-bar');
if (bar) bar.style.display = 'none';
}




function activateLiberationOffers() {

  const statusBar = document.getElementById('offers-filter-bar');
  if (statusBar) {
    statusBar.style.display = 'inline-flex';
  }

  
  if (typeof filterLiberationOffers === 'function') {
    filterLiberationOffers();
  } else {
  
    const firstSection = document.querySelector('.bracelets-section');
    if (firstSection) {
      firstSection.scrollIntoView({ behavior: 'smooth' });
    }
  }
}

function resetOffersFilter() {
 
  document.querySelectorAll('.card').forEach(card => card.style.display = '');
  document.querySelectorAll('section, .bracelets-section').forEach(sec => sec.style.display = '');
  
  
  const statusBar = document.getElementById('offers-filter-bar');
  if (statusBar) {
    statusBar.style.display = 'none';
  }
}

function spawnSyrianFlags() {
  const btn = document.getElementById('liberationOffersBtn');
  if (!btn) return;

  const newSyriaFlagSVG = '<svg width="22" height="15" viewBox="0 0 30 20" style="border-radius:2px; box-shadow:0 1px 3px rgba(0,0,0,0.25); display:block;"><rect width="30" height="6.67" y="0" fill="#007A3D"/><rect width="30" height="6.67" y="6.67" fill="#FFFFFF"/><rect width="30" height="6.67" y="13.33" fill="#000000"/><polygon points="7.5,7.8 8.1,9.6 10,9.6 8.5,10.7 9,12.5 7.5,11.4 6,12.5 6.5,10.7 5,9.6 6.9,9.6" fill="#CE1126"/><polygon points="15,7.8 15.6,9.6 17.5,9.6 16,10.7 16.5,12.5 15,11.4 13.5,12.5 14,10.7 12.5,9.6 14.4,9.6" fill="#CE1126"/><polygon points="22.5,7.8 23.1,9.6 25,9.6 23.5,10.7 24,12.5 22.5,11.4 21,12.5 21.5,10.7 20,9.6 21.9,9.6" fill="#CE1126"/></svg>';

  for (let i = 0; i < 4; i++) {
    const flag = document.createElement('span');
    flag.className = 'floating-flag';
    flag.innerHTML = newSyriaFlagSVG;

    const tx = (Math.random() * 140 - 70).toFixed(0) + 'px';
    const ty = (Math.random() * -65 - 35).toFixed(0) + 'px';
    const rot = (Math.random() * 40 - 20).toFixed(0) + 'deg';

    flag.style.setProperty('--tx', tx);
    flag.style.setProperty('--ty', ty);
    flag.style.setProperty('--rot', rot);

    btn.appendChild(flag);
    setTimeout(() => flag.remove(), 1800);
  }
}

setInterval(spawnSyrianFlags, 2000);

// === تحميل المنتجات الديناميكية وعرض نافذة (فيديو / على الواقع) ===
function buildSwatchBackground(v) {
  const cols = (Array.isArray(v.colors) && v.colors.length) ? v.colors : [v.colorHex || '#c69c53'];
  if (cols.length === 1) return cols[0];
  const step = 100 / cols.length;
  const stops = cols.map((c, i) => `${c} ${(i * step).toFixed(1)}% ${((i + 1) * step).toFixed(1)}%`).join(', ');
  return `linear-gradient(135deg, ${stops})`;
}

async function loadDynamicStoreProducts() {
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/products?select=*&order=created_at.desc`, {
      headers: { 'apikey': SUPABASE_KEY, 'Authorization': `Bearer ${SUPABASE_KEY}` }
    });
    const products = await res.json();
    if (!Array.isArray(products) || products.length === 0) return;

    products.forEach(p => {
      const section = document.getElementById(`${p.category}-section`);
      if (!section) return;
      const grid = section.querySelector('.bracelets-grid');
      if (!grid) return;

      const cardId = `dyn-card-${p.id}`;
      const sliderId = `dyn-slider-${p.id}`;
      const variants = (p.variants && p.variants.length) ? p.variants : [{ name: 'افتراضي', colors: ['#c69c53'], img: 'logo.webp' }];
      const first = variants[0];

      const imgsHtml = variants.map(v => `<img src="${v.img}" alt="${p.title} - ${v.name}">`).join('');
      const navBtnsHtml = variants.length > 1 ? `
        <button type="button" class="slide-nav-btn prev" onclick="moveSlider('${sliderId}', -1)">❮</button>
        <button type="button" class="slide-nav-btn next" onclick="moveSlider('${sliderId}', 1)">❯</button>
      ` : '';

      const swatchesHtml = variants.map((v, idx) => `
        <button type="button" class="swatch ${idx === 0 ? 'active' : ''}"
          style="background:${buildSwatchBackground(v)};"
          title="${v.name}"
          onclick="selectBraceletColor('${cardId}', '${sliderId}', ${idx}, '${v.name.replace(/'/g, "\\'")}', '${v.img}', this)">
        </button>
      `).join('');

      const couplesHtml = p.has_couples ? `
        <div class="type-pills">
          <button type="button" class="type-pill active" onclick="selectBraceletType('${cardId}', 'مفرد', ${p.price}, this)">قطعة مفردة</button>
          <button type="button" class="type-pill" onclick="selectBraceletType('${cardId}', 'كابلز (قطعتين)', ${p.couples_price || p.price * 2}, this)">كابلز (قطعتين)</button>
        </div>
      ` : '';

      const hasMedia = p.video_url || (p.real_images && p.real_images.length > 0);
      const mediaBtnHtml = hasMedia ? `
        <button type="button" onclick='openProductMediaModal(${JSON.stringify({ title: p.title, video: p.video_url || "", images: p.real_images || [] })})'
          style="background:#faf6f0; color:#3d2817; border:1.5px solid #c69c53; padding:7px 10px; width:100%; border-radius:10px; font-family:Cairo,sans-serif; font-weight:700; font-size:13px; cursor:pointer; margin-bottom:7px;">
          🎬 فيديو / على الواقع
        </button>
      ` : '';

      const card = document.createElement('div');
      card.className = 'card ';
      card.id = cardId;
      card.dataset.color = first.name;
      card.dataset.type = p.has_couples ? 'مفرد' : 'قطعة واحدة';
      card.dataset.price = p.price;
      card.dataset.img = first.img;

      card.innerHTML = `
        <div class="card-slider-box" style="position:relative;">
          ${p.is_on_sale ? '<div class="liberation-green-ribbon">عرض التحرير</div>' : ''}
          ${navBtnsHtml}
          <div class="card-slider" id="${sliderId}">${imgsHtml}</div>
        </div>
        <h3>${p.title}</h3>
        <p style="font-size:13px; color:#7a5c43; margin:4px 0;">${p.description || ''}</p>
        <div class="swatches-row">${swatchesHtml}</div>
        <div style="font-size:12px; font-weight:bold; color:#7a5c43;">اللون المختار: <span class="selected-color-lbl">${first.name}</span></div>
        ${couplesHtml}
        <div class="price">
         
          <span class="price-val" >${Number(p.price).toLocaleString()}</span> ليرة سورية جديدة
        </div>
        ${mediaBtnHtml}
        <button type="button" class="add-btn" onclick="addBraceletToCart('${cardId}', '${p.title.replace(/'/g, "\\'")}')">+ أضف إلى السلة</button>
      `;
      grid.prepend(card);
    });
  } catch (e) {
    console.error("Error loading products:", e);
  }
}

function openProductMediaModal(data) {
  let modal = document.getElementById('productMediaModal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'productMediaModal';
    modal.style.cssText = "position:fixed; inset:0; background:rgba(0,0,0,0.82); z-index:99999; display:flex; justify-content:center; align-items:center; padding:15px;";
    document.body.appendChild(modal);
  }

  let videoHtml = '';
  if (data.video) {
    if (data.video.match(/\.(mp4|webm|ogg)(\?|$)/i) || data.video.includes('supabase.co/storage')) {
      videoHtml = `<video src="${data.video}" controls autoplay playsinline style="width:100%; max-height:340px; border-radius:12px; border:1.5px solid #c69c53; background:#000; margin-bottom:12px;"></video>`;
    } else {
      videoHtml = `<a href="${data.video}" target="_blank" style="display:block; background:#3d2817; color:#c69c53; padding:12px; border-radius:10px; text-decoration:none; font-weight:800; margin-bottom:12px;">▶️ مشاهدة فيديو المنتج على الواقع</a>`;
    }
  }

  let imgsHtml = '';
  if (data.images && data.images.length > 0) {
    imgsHtml = `<div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(120px, 1fr)); gap:8px; margin-top:8px;">` +
      data.images.map(src => `<img src="${src}" style="width:100%; height:140px; object-fit:cover; border-radius:10px; border:1.5px solid #c69c53;">`).join('') +
      `</div>`;
  }

  modal.innerHTML = `
    <div style="background:#faf6f0; border:2px solid #c69c53; border-radius:16px; padding:20px; max-width:460px; width:100%; max-height:86vh; overflow-y:auto; text-align:center; position:relative; font-family:Cairo,sans-serif;">
      <button onclick="document.getElementById('productMediaModal').style.display='none'" style="position:absolute; top:10px; left:14px; background:none; border:none; font-size:24px; color:#3d2817; cursor:pointer; font-weight:bold;">×</button>
      <h3 style="color:#3d2817; margin:0 0 12px; font-size:18px;">🎬 ${data.title} — على الواقع</h3>
      ${videoHtml}
      ${imgsHtml}
    </div>
  `;
  modal.style.display = 'flex';
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', loadDynamicStoreProducts);
} else {
  loadDynamicStoreProducts();
}

// === نظام الإشعارات الفورية الشامل لجميع المتصفحات (مع الفتح التلقائي في Chrome للأندرويد) ===
(function() {
  const ua = navigator.userAgent || '';
  const isInApp = /Instagram|FBAN|FBAV|Telegram|WhatsApp|Snapchat|TikTok|Line/i.test(ua);
  const isIOS = /iPad|iPhone|iPod/.test(ua) && !window.MSStream;
  const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone;

  function showToast(msg) {
    const t = document.createElement('div');
    t.style.cssText = 'position:fixed; bottom:25px; left:50%; transform:translateX(-50%); background:#3d2817; color:#c69c53; border:1px solid #c69c53; padding:10px 18px; border-radius:30px; font-family:Cairo,sans-serif; font-size:13px; font-weight:700; z-index:9999999; box-shadow:0 6px 20px rgba(0,0,0,0.35); text-align:center; max-width:90%;';
    t.innerText = msg;
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 3500);
  }

  function showMiniBell() {
    if (document.getElementById('alekMiniBell')) return;
    const b = document.createElement('button');
    b.id = 'alekMiniBell';
    b.innerHTML = '🔔';
    b.style.cssText = 'position:fixed; bottom:82px; left:16px; width:44px; height:44px; border-radius:50%; background:#3d2817; color:#c69c53; border:2px solid #c69c53; font-size:19px; cursor:pointer; z-index:99999; box-shadow:0 4px 12px rgba(0,0,0,0.25);';
    b.onclick = () => { sessionStorage.removeItem('alek_hide_push'); b.remove(); openPushPrompt(); };
    document.body.appendChild(b);
  }

  function openPushPrompt() {
    if (document.getElementById('alekPushBox')) return;
    const box = document.createElement('div');
    box.id = 'alekPushBox';
    box.style.cssText = 'position:fixed; bottom:16px; left:50%; transform:translateX(-50%); width:92%; max-width:390px; background:#3d2817; color:#faf6f0; border:2px solid #c69c53; border-radius:16px; padding:15px 16px; z-index:999999; box-shadow:0 10px 28px rgba(0,0,0,0.45); font-family:Cairo,sans-serif; text-align:right; direction:rtl;';

    if (isInApp && !isIOS) {
      // أندرويد داخل إنستغرام / فيسبوك: فتح تلقائي في Chrome بضغطة زر
      box.innerHTML = `
        <div style="font-weight:800; color:#c69c53; font-size:15px; margin-bottom:5px;">🔔 افتح المتجر في Chrome</div>
        <div style="font-size:13px; line-height:1.6; margin-bottom:10px;">متصفح التطبيقات لا يدعم الإشعارات؛ اضغط الزر بالأسفل لفتح متجرنا في <b>Chrome</b> وتفعيل التنبيهات فوراً ✨</div>
        <div style="display:flex; gap:8px;">
          <button id="btnOpenChromeAndroid" style="flex:1; background:#c69c53; color:#3d2817; border:none; padding:9px; border-radius:9px; font-family:Cairo,sans-serif; font-weight:800; cursor:pointer;">الفتح في Chrome الآن 🚀</button>
          <button id="btnClosePush" style="background:transparent; color:#d4c5ae; border:1px solid #7a5c43; padding:9px 12px; border-radius:9px; font-family:Cairo,sans-serif; cursor:pointer;">إغلاق</button>
        </div>
      `;
    } else if (isInApp && isIOS) {
      // آيفون داخل إنستغرام / فيسبوك: توجيه لـ Safari + زر نسخ احتياطي
      box.innerHTML = `
        <div style="font-weight:800; color:#c69c53; font-size:15px; margin-bottom:5px;">🔔 افتح المتجر في Safari</div>
        <div style="font-size:13px; line-height:1.6; margin-bottom:10px;">لتفعيل إشعارات الآيفون: اضغط النقاط الثلاث <b>•••</b> أو أيقونة البوصلة <b>🧭</b> بالأسفل واختار <b>«Open in Safari»</b> ثم أضيفيه للشاشة الرئيسية ✨</div>
        <div style="display:flex; gap:8px;">
          <button id="btnCopyStoreUrl" style="flex:1; background:#c69c53; color:#3d2817; border:none; padding:9px; border-radius:9px; font-family:Cairo,sans-serif; font-weight:800; cursor:pointer;">نسخ رابط المتجر 📋</button>
          <button id="btnClosePush" style="background:transparent; color:#d4c5ae; border:1px solid #7a5c43; padding:9px 12px; border-radius:9px; font-family:Cairo,sans-serif; cursor:pointer;">إغلاق</button>
        </div>
      `;
    } else if (isIOS && !isStandalone) {
      box.innerHTML = `
        <div style="font-weight:800; color:#c69c53; font-size:15px; margin-bottom:5px;">🔔 إشعارات Alek Store للآيفون</div>
        <div style="font-size:13px; line-height:1.6; margin-bottom:10px;">لتصلك إشعارات المنتجات الجديدة والعروض الحصرية: اضغطي على زر المشاركة <b>⬆️</b> بالأسفل ثم اختار <b>«إضافة إلى الشاشة الرئيسية»</b>.</div>
        <button id="btnClosePush" style="width:100%; background:#c69c53; color:#3d2817; border:none; padding:8px; border-radius:9px; font-family:Cairo,sans-serif; font-weight:800; cursor:pointer;">فهمت ✨</button>
      `;
    } else {
      box.innerHTML = `
        <div style="font-weight:800; color:#c69c53; font-size:15px; margin-bottom:4px;">🔔 كون/ي أول من يعلم بالجديد!</div>
        <div style="font-size:13px; margin-bottom:12px; line-height:1.5;">اضغط/ي <b>تفعيل الإشعارات</b> ثم اختار/ي <b>سماح (Allow)</b> بالرسالة التي ستظهر بالأعلى ليصلك كل جديد ✨</div>
        <div style="display:flex; gap:8px;">
          <button id="btnAllowPush" style="flex:1; background:#c69c53; color:#3d2817; border:none; padding:9px; border-radius:10px; font-family:Cairo,sans-serif; font-weight:800; cursor:pointer;">تفعيل الإشعارات ✨</button>
          <button id="btnClosePush" style="background:transparent; color:#d4c5ae; border:1px solid #7a5c43; padding:9px 12px; border-radius:10px; font-family:Cairo,sans-serif; cursor:pointer;">لاحقاً</button>
        </div>
      `;
    }
    document.body.appendChild(box);

    document.getElementById('btnClosePush').onclick = () => {
      sessionStorage.setItem('alek_hide_push', '1');
      box.remove();
      showMiniBell();
    };

    const openChromeBtn = document.getElementById('btnOpenChromeAndroid');
    if (openChromeBtn) {
      openChromeBtn.onclick = () => {
        const urlNoProtocol = window.location.href.replace(/^https?:\/\//, '');
        window.location.href = `intent://${urlNoProtocol}#Intent;scheme=https;package=com.android.chrome;end`;
      };
    }

    const copyBtn = document.getElementById('btnCopyStoreUrl');
    if (copyBtn) {
      copyBtn.onclick = () => {
        navigator.clipboard.writeText(window.location.href);
        showToast('✅ تم نسخ الرابط! الصقيه في متصفح Safari');
      };
    }

    const allowBtn = document.getElementById('btnAllowPush');
    if (allowBtn) {
      allowBtn.onclick = async function() {
        if (!('Notification' in window) || !('serviceWorker' in navigator)) {
          showToast('⚠️ هذا المتصفح لا يدعم الإشعارات، جربي متصفح Chrome');
          box.remove();
          return;
        }
        this.innerText = 'جاري التفعيل...';
        try {
          const perm = await Notification.requestPermission();
          if (perm !== 'granted') {
            showToast('يرجى السماح بالإشعارات من إعدادات المتصفح 🔔');
            box.remove();
            showMiniBell();
            return;
          }
          const s1 = document.createElement('script');
          s1.src = 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js';
          s1.onload = () => {
            const s2 = document.createElement('script');
            s2.src = 'https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js';
            s2.onload = async () => {
              if (!firebase.apps.length) {
                firebase.initializeApp({
                  apiKey: "AIzaSyCSLJ1hLHareLcm2f47k7R9e94S2__tiSo",
                  authDomain: "alek-store-sy.firebaseapp.com",
                  projectId: "alek-store-sy",
                  storageBucket: "alek-store-sy.firebasestorage.app",
                  messagingSenderId: "548433474828",
                  appId: "1:548433474828:web:aa9b373aeb483b5efb4529"
                });
              }
              const swReg = await navigator.serviceWorker.register('./firebase-messaging-sw.js');
              const token = await firebase.messaging().getToken({
                vapidKey: "BAIk0lNL_l8UtueapwNKJGaNrB31txNmqsRowAy-4N1bfY5lSTy5Q8TDvEEZ1XpQtwpKx_Kb_UIlpF5ioJ8z3YM",
                serviceWorkerRegistration: swReg
              });
              if (token) {
                await fetch('https://suwvqqbwmlrmdvlwrsqn.supabase.co/rest/v1/push_subscribers', {
                  method: 'POST',
                  headers: {
                    'apikey': 'sb_publishable_7hIB00iIqNbZkH-3yv2LEw_qnTbzO2A',
                    'Authorization': 'Bearer sb_publishable_7hIB00iIqNbZkH-3yv2LEw_qnTbzO2A',
                    'Content-Type': 'application/json',
                    'Prefer': 'resolution=merge-duplicates'
                  },
                  body: JSON.stringify({ token: token })
                });
                showToast('✨ تم تفعيل إشعارات Alek Store بنجاح!');
              }
              box.remove();
            };
            document.head.appendChild(s2);
          };
          document.head.appendChild(s1);
        } catch (e) {
          showToast('⚠️ تعذّر التفعيل في هذا المتصفح، جربي Chrome');
          box.remove();
          showMiniBell();
        }
      };
    }
  }

  setTimeout(() => {
    if (!isInApp && !isIOS && ('Notification' in window) && Notification.permission === 'granted') return;
    if (sessionStorage.getItem('alek_hide_push')) { showMiniBell(); return; }
    openPushPrompt();
  }, 2000);
})();
