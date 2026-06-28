const products = [
    { id: 1, name: "Real Madrid 2025 Home Jersey", price: 2499, img: "https://picsum.photos/id/1015/400/300" },
    { id: 2, name: "Barcelona 2025 Away Jersey", price: 2399, img: "https://picsum.photos/id/201/400/300" },
    { id: 3, name: "Manchester United 2025 Home", price: 2599, img: "https://picsum.photos/id/237/400/300" },
    { id: 4, name: "PSG Neymar Jersey", price: 2299, img: "https://picsum.photos/id/301/400/300" },
    { id: 5, name: "Black Hoodie", price: 1899, img: "https://picsum.photos/id/401/400/300" },
    { id: 6, name: "Classic T-Shirt Pack", price: 1499, img: "https://picsum.photos/id/180/400/300" }
];

let cart = JSON.parse(localStorage.getItem('cart')) || [];

function renderProducts() {
    const grid = document.getElementById('products-grid');
    grid.innerHTML = '';
    products.forEach(product => {
        grid.innerHTML += `
            <div class="product-card">
                <img src="${product.img}" alt="${product.name}">
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <p>Rs. ${product.price}</p>
                    <button class="add-to-cart" onclick="addToCart(${product.id})">Add to Cart</button>
                </div>
            </div>
        `;
    });
}

function addToCart(id) {
    const product = products.find(p => p.id === id);
    const existing = cart.find(item => item.id === id);
    if (existing) existing.quantity += 1;
    else cart.push({ ...product, quantity: 1 });
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    alert(`${product.name} added to cart!`);
}

function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cart-count').textContent = count;
}

function toggleCart() {
    const modal = document.getElementById('cart-modal');
    const itemsDiv = document.getElementById('cart-items');
    let html = '';
    let total = 0;

    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        html += `
            <div class="cart-item">
                <div><strong>${item.name}</strong><br>Rs. ${item.price} × ${item.quantity}</div>
                <div style="text-align:right">
                    Rs. ${itemTotal}<br>
                    <button onclick="changeQuantity(${index}, -1)">-</button>
                    <button onclick="changeQuantity(${index}, 1)">+</button>
                    <button onclick="removeFromCart(${index})" style="color:red">Remove</button>
                </div>
            </div>
        `;
    });

    itemsDiv.innerHTML = html || '<p>Your cart is empty.</p>';
    document.getElementById('cart-total').textContent = `Rs. ${total}`;
    modal.style.display = 'block';
}

function changeQuantity(index, change) {
    cart[index].quantity += change;
    if (cart[index].quantity < 1) cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    toggleCart();
    updateCartCount();
}

function removeFromCart(index) {
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    toggleCart();
    updateCartCount();
}

function checkout() {
    toggleCart();
    document.getElementById('checkout-modal').style.display = 'block';
}

function closeCheckout() {
    document.getElementById('checkout-modal').style.display = 'none';
}

// Send via WhatsApp (Full International Format)
function sendToWhatsApp() {
    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;
    const address = document.getElementById('address').value;
    const notes = document.getElementById('notes').value;

    if (!name || !phone || !address) {
        alert("Please fill all required fields");
        return;
    }

    let message = `🛒 *New Order - Jersey Village*%0A%0A`;
    message += `👤 Name: ${name}%0A`;
    message += `📞 Phone: ${phone}%0A`;
    message += `📍 Address: ${address}%0A`;
    if (notes) message += `📝 Notes: ${notes}%0A%0A`;

    let total = 0;
    cart.forEach(item => {
        message += `• ${item.name} × ${item.quantity} = Rs. ${item.price * item.quantity}%0A`;
        total += item.price * item.quantity;
    });
    message += `%0A💰 Total: Rs. ${total}`;

    const whatsappUrl = `https://wa.me/9779749395367?text=${message}`;
    window.open(whatsappUrl, '_blank');

    finishOrder();
}

// Send via Email
function sendToEmail() {
    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;
    const address = document.getElementById('address').value;
    const notes = document.getElementById('notes').value;

    if (!name || !phone || !address) {
        alert("Please fill all required fields");
        return;
    }

    let subject = "New Order - Jersey Village";
    let body = `New Order Details:%0A%0A`;
    body += `Name: ${name}%0A`;
    body += `Phone: ${phone}%0A`;
    body += `Address: ${address}%0A`;
    if (notes) body += `Notes: ${notes}%0A%0A`;

    let total = 0;
    body += `Items:%0A`;
    cart.forEach(item => {
        body += `- ${item.name} × ${item.quantity} = Rs. ${item.price * item.quantity}%0A`;
        total += item.price * item.quantity;
    });
    body += `%0ATotal: Rs. ${total}`;

    const emailUrl = `mailto:jerseyvillage6@gmail.com?subject=${encodeURIComponent(subject)}&body=${body}`;
    window.location.href = emailUrl;

    finishOrder();
}

function finishOrder() {
    alert("Order sent successfully! We will contact you soon for confirmation.");
    cart = [];
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    closeCheckout();
}

// Initialize
renderProducts();
updateCartCount();