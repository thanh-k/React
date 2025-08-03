// src/components/jsx/cart.js
const CART_KEY = 'my_cart';

export function getCart() {
    const cart = localStorage.getItem(CART_KEY);
    return cart ? JSON.parse(cart) : [];
}

export function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

export function addToCart(product, qty = 1) {
    let cart = getCart();
    const index = cart.findIndex(item => item.id === product.id);
    if (index > -1) {
        cart[index].qty += qty;
    } else {
        cart.push({ ...product, qty });
    }
    saveCart(cart);
}

export function updateCart(productId, qty) {
    let cart = getCart();
    cart = cart.map(item =>
        item.id === productId ? { ...item, qty: Math.max(1, qty) } : item
    );
    saveCart(cart);
}

export function removeFromCart(productId) {
    let cart = getCart();
    cart = cart.filter(item => item.id !== productId);
    saveCart(cart);
}

export function clearCart() {
    saveCart([]);
}
export function getCartTotalQty() {
    return getCart().reduce((sum, item) => sum + Number(item.qty), 0);
}