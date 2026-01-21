// ================================
// SEPET VERİSİ
// ================================
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// ================================
// SHOP SAYFASI - SEPETE EKLE
// (Beden yoksa varsayılan: "STD")
// ================================
function addToCart(id) {
    if (typeof products === "undefined") return;

    const product = products.find(p => p.id === id);
    if (!product) return;

    const existing = cart.find(
        item => item.id === id && item.size === "STD"
    );

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            ...product,
            size: "STD",
            quantity: 1
        });
    }

    saveCart();
    alert("Ürün sepete eklendi 🛒");
}

// ================================
// SPRODUCT SAYFASI - BEDENLİ EKLE
// ================================
function addProductToCart(product, size, qty) {
    if (!size) {
        alert("Lütfen beden seçiniz!");
        return;
    }

    const existing = cart.find(
        item => item.id === product.id && item.size === size
    );

    if (existing) {
        existing.quantity += qty;
    } else {
        cart.push({
            ...product,
            size: size,
            quantity: qty
        });
    }

    saveCart();
    alert("Ürün sepete eklendi 🛒");
}

// ================================
// SEPET SAYISI
// ================================
function updateCartCount() {
    const count = cart.reduce((sum, i) => sum + i.quantity, 0);
    const el = document.getElementById("cart-count");
    if (el) el.innerText = count;
}

// ================================
// SEPETİ YÜKLE (cart.html)
// ================================
function loadCart() {
    const cartItems = document.getElementById("cart-items");
    const totalEl = document.getElementById("cart-total");

    if (!cartItems || !totalEl) return;

    cartItems.innerHTML = "";
    let total = 0;

    cart.forEach(item => {
        const subtotal = item.price * item.quantity;
        total += subtotal;

        cartItems.innerHTML += `
            <tr>
                <td><img src="${item.image}" width="60"></td>
                <td>
                    ${item.name}<br>
                    <small>Beden: ${item.size}</small>
                </td>
                <td>${item.price} ₺</td>
                <td>
                    <button onclick="changeQty(${item.id}, '${item.size}', -1)">-</button>
                    ${item.quantity}
                    <button onclick="changeQty(${item.id}, '${item.size}', 1)">+</button>
                </td>
                <td>${subtotal.toFixed(2)} ₺</td>
                <td>
                    <button onclick="removeItem(${item.id}, '${item.size}')">
                        Sil
                    </button>
                </td>
            </tr>
        `;
    });

    totalEl.innerText = total.toFixed(2) + " ₺";
    updateCartCount();
}

// ================================
// ADET DEĞİŞTİR
// ================================
function changeQty(id, size, delta) {
    const item = cart.find(i => i.id === id && i.size === size);
    if (!item) return;

    item.quantity += delta;

    if (item.quantity <= 0) {
        cart = cart.filter(i => !(i.id === id && i.size === size));
    }

    saveCart();
    loadCart();
}

// ================================
// ÜRÜN SİL
// ================================
function removeItem(id, size) {
    cart = cart.filter(i => !(i.id === id && i.size === size));
    saveCart();
    loadCart();
}

// ================================
// LOCAL STORAGE KAYIT
// ================================
function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
}

// ================================
// CONTACT FORM VALIDATION
// ================================
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = document.getElementById("name")?.value.trim();
        const email = document.getElementById("email")?.value.trim();
        const subject = document.getElementById("subject")?.value.trim();
        const message = document.getElementById("message")?.value.trim();

        if (!name || !email || !subject || !message) {
            alert("Lütfen tüm bilgileri giriniz!");
        } else {
            alert("Mesajınız başarıyla gönderildi ✅");
            contactForm.reset();
        }
    });
}

// ================================
// SAYFA YÜKLENİNCE
// ================================
document.addEventListener("DOMContentLoaded", () => {
    updateCartCount();
    loadCart();
});
