// GTM Dynamic Injection
const urlParams = new URLSearchParams(window.location.search);
const gtmParam = urlParams.get('gtm');
if (gtmParam) {
    sessionStorage.setItem('gtm_id', gtmParam);
    console.log("Saved GTM ID:", gtmParam);
}
const gtmId = sessionStorage.getItem('gtm_id');

window.dataLayer = window.dataLayer || [];

if (gtmId) {
    console.log("Injecting GTM with ID:", gtmId);
    (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
    new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
    j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
    'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
    })(window,document,'script','dataLayer',gtmId);
} else {
    console.log("No GTM ID found. Append ?gtm=GTM-XXXXX to URL to enable tracking.");
}

// Product Database
const products = {
    "18747912": { id: "18747912", name: "Marlboro Gold", brand: "Marlboro", category: "Cigarettes", price: 9.99, image: "https://upload.wikimedia.org/wikipedia/commons/b/bd/Pack_of_Marlboro_Gold_Soft_Pack.jpg" },
    "18747913": { id: "18747913", name: "Camel Blue", brand: "Camel", category: "Cigarettes", price: 9.50, image: "https://upload.wikimedia.org/wikipedia/commons/7/79/Camel_blue_cigarettes_%28China%29.jpg" },
    "18747914": { id: "18747914", name: "Winston Red", brand: "Winston", category: "Cigarettes", price: 9.00, image: "https://upload.wikimedia.org/wikipedia/commons/b/b1/Marlboro-Aschenbecher_und_Winston-Zigarettenschachtel_%28cropped%29.JPG" }
};

const promotions = [
    { promotion_id: "P_SUMMER_01", promotion_name: "Summer Sale", creative_name: "Hero Banner", creative_slot: "top_banner", item: products["18747912"] }
];

// Cart State Management
function getCart() { return JSON.parse(localStorage.getItem('cart') || '[]'); }
function saveCart(cart) { localStorage.setItem('cart', JSON.stringify(cart)); updateCartCount(); }
function clearCart() { localStorage.removeItem('cart'); updateCartCount(); }

function updateCartCount() {
    const el = document.getElementById('cart-count');
    if (el) {
        let cart = getCart();
        let qty = cart.reduce((sum, item) => sum + item.quantity, 0);
        el.innerText = qty;
    }
}
document.addEventListener('DOMContentLoaded', updateCartCount);

// Helper for total value
function getCartTotal(cart) {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
}

// Format items for GA4 DataLayer
function formatGa4Items(cart) {
    return cart.map((item, index) => ({
        item_id: item.id,
        item_name: item.name,
        item_brand: item.brand,
        item_category: item.category,
        price: item.price,
        quantity: item.quantity || 1,
        index: index + 1
    }));
}
