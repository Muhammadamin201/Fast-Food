// Loading
window.addEventListener('load', () => {
    setTimeout(() => {
        document.getElementById('loader').classList.add('hide');
        setTimeout(() => {
            document.getElementById('loader').style.display = 'none';
        }, 500);
    }, 1000);
});

// Restoranlar ma'lumotlari
const restaurants = [
    { id: 1, name: "Osh Markazi", cuisine: "O'zbek milliy taomlari", rating: 4.8, deliveryTime: "30-40 min", minOrder: 30000, icon: "🍚", category: "uzbek" },
    { id: 2, name: "Pizza Hut", cuisine: "Italyan pitsasi", rating: 4.7, deliveryTime: "25-35 min", minOrder: 45000, icon: "🍕", category: "pizza" },
    { id: 3, name: "Burger King", cuisine: "Amerika fastfudi", rating: 4.6, deliveryTime: "20-30 min", minOrder: 35000, icon: "🍔", category: "fastfood" },
    { id: 4, name: "Sushi Master", cuisine: "Yapon sushesi", rating: 4.9, deliveryTime: "35-45 min", minOrder: 50000, icon: "🍣", category: "sushi" },
    { id: 5, name: "Coffee House", cuisine: "Kofe va desertlar", rating: 4.5, deliveryTime: "15-25 min", minOrder: 20000, icon: "☕", category: "drinks" },
    { id: 6, name: "Manti House", cuisine: "O'zbek manti va somsa", rating: 4.7, deliveryTime: "30-40 min", minOrder: 25000, icon: "🥟", category: "uzbek" },
    { id: 7, name: "KFC", cuisine: "Tovuq va fri", rating: 4.5, deliveryTime: "20-30 min", minOrder: 35000, icon: "🍗", category: "fastfood" },
    { id: 8, name: "Sweets Corner", cuisine: "Tort va shirinliklar", rating: 4.8, deliveryTime: "25-35 min", minOrder: 30000, icon: "🍰", category: "desserts" }
];

// Menyu ma'lumotlari (restoran bo'yicha)
const menuData = {
    1: [ // Osh Markazi
        { id: 101, name: "Osh", desc: "An'anaviy O'zbek oshi", price: 25000, category: "Asosiy taomlar" },
        { id: 102, name: "Manti", desc: "Bug'da pishirilgan manti (5 dona)", price: 18000, category: "Asosiy taomlar" },
        { id: 103, name: "Somsa", desc: "Tandir somsa (2 dona)", price: 12000, category: "Aperitivlar" },
        { id: 104, name: "Shashlik", desc: "Qo'zi go'shtidan shashlik", price: 22000, category: "Asosiy taomlar" },
        { id: 105, name: "Choy", desc: "Ko'k choy", price: 3000, category: "Ichimliklar" }
    ],
    2: [ // Pizza Hut
        { id: 201, name: "Margherita", desc: "Pomidor, mozzarella, reyhan", price: 45000, category: "Pitsalar" },
        { id: 202, name: "Pepperoni", desc: "Pepperoni kolbasasi, pishloq", price: 55000, category: "Pitsalar" },
        { id: 203, name: "4 Seasons", desc: "4 xil to'ldirma", price: 65000, category: "Pitsalar" },
        { id: 204, name: "Chicken Wings", desc: "Tovuq qanotchalari", price: 28000, category: "Snacklar" },
        { id: 205, name: "Coca-Cola", desc: "0.5 litr", price: 7000, category: "Ichimliklar" }
    ],
    3: [ // Burger King
        { id: 301, name: "Whopper", desc: "Katta burger", price: 32000, category: "Burgerlar" },
        { id: 302, name: "Cheeseburger", desc: "Pishloqli burger", price: 18000, category: "Burgerlar" },
        { id: 303, name: "Fries", desc: "Kartoshka fri", price: 12000, category: "Snacklar" },
        { id: 304, name: "Chicken Nuggets", desc: "6 dona", price: 15000, category: "Snacklar" },
        { id: 305, name: "Milkshake", desc: "Sut kokteyli", price: 18000, category: "Ichimliklar" }
    ],
    4: [ // Sushi Master
        { id: 401, name: "California Roll", desc: "8 dona", price: 48000, category: "Rollar" },
        { id: 402, name: "Philadelphia Roll", desc: "8 dona", price: 58000, category: "Rollar" },
        { id: 403, name: "Nigiri Set", desc: "6 dona", price: 42000, category: "Setlar" },
        { id: 404, name: "Miso Soup", desc: "An'anaviy sho'rva", price: 12000, category: "Sho'rvalar" },
        { id: 405, name: "Green Tea", desc: "Yashil choy", price: 5000, category: "Ichimliklar" }
    ],
    5: [ // Coffee House
        { id: 501, name: "Espresso", desc: "Kuchli qahva", price: 12000, category: "Qahvalar" },
        { id: 502, name: "Cappuccino", desc: "Sutli qahva", price: 18000, category: "Qahvalar" },
        { id: 503, name: "Latte", desc: "Ko'pikli qahva", price: 20000, category: "Qahvalar" },
        { id: 504, name: "Croissant", desc: "Fransuz kruassani", price: 15000, category: "Desertlar" },
        { id: 505, name: "Cheesecake", desc: "Pishloqli tort", price: 22000, category: "Desertlar" }
    ],
    6: [ // Manti House
        { id: 601, name: "Manti", desc: "Go'shtli manti (5 dona)", price: 20000, category: "Asosiy taomlar" },
        { id: 602, name: "Somsa", desc: "Go'shtli somsa", price: 8000, category: "Aperitivlar" },
        { id: 603, name: "Lag'mon", desc: "Uyg'ur lag'moni", price: 22000, category: "Asosiy taomlar" },
        { id: 604, name: "Sho'rva", desc: "Mastava", price: 15000, category: "Sho'rvalar" }
    ],
    7: [ // KFC
        { id: 701, name: "Bucket 8pcs", desc: "8 dona tovuq", price: 55000, category: "Setlar" },
        { id: 702, name: "Zinger Burger", desc: "Tovuqli burger", price: 25000, category: "Burgerlar" },
        { id: 703, name: "Fries", desc: "Kartoshka fri", price: 10000, category: "Snacklar" },
        { id: 704, name: "Mashed Potatoes", desc: "Kartoshka pyuresi", price: 8000, category: "Garnirlar" }
    ],
    8: [ // Sweets Corner
        { id: 801, name: "Medovik", desc: "Asalli tort", price: 28000, category: "Tortlar" },
        { id: 802, name: "Napoleon", desc: "Qatqatli tort", price: 30000, category: "Tortlar" },
        { id: 803, name: "Ice Cream", desc: "Pistaquli muzqaymoq", price: 12000, category: "Desertlar" },
        { id: 804, name: "Baklava", desc: "An'anaviy shirinlik", price: 18000, category: "Desertlar" }
    ]
};

// Savatcha
let cart = [];
let currentRestaurant = null;

// Section Navigation
function showSection(sectionName) {
    const sections = ['home', 'restaurants', 'order', 'tracking', 'contact'];
    sections.forEach(section => {
        const element = document.getElementById(`${section}Section`);
        if (element) element.classList.remove('active');
    });
    document.getElementById(`${sectionName}Section`).classList.add('active');
    
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-section') === sectionName) {
            link.classList.add('active');
        }
    });
    
    document.querySelector('.nav-menu')?.classList.remove('active');
    
    // Load data when section opens
    if (sectionName === 'restaurants') {
        loadAllRestaurants();
    }
}

// Load popular restaurants on home page
function loadPopularRestaurants() {
    const popular = restaurants.slice(0, 4);
    const grid = document.getElementById('popularRestaurantsGrid');
    if (grid) {
        grid.innerHTML = popular.map(rest => `
            <div class="restaurant-card" onclick="selectRestaurant(${rest.id})">
                <div class="restaurant-img">${rest.icon}</div>
                <div class="restaurant-info">
                    <div class="restaurant-name">${rest.name}</div>
                    <div class="restaurant-cuisine">${rest.cuisine}</div>
                    <div class="restaurant-rating">
                        <span class="stars">${'★'.repeat(Math.floor(rest.rating))}${'☆'.repeat(5 - Math.floor(rest.rating))}</span>
                        <span>${rest.rating}</span>
                    </div>
                    <div class="delivery-time"><i class="fas fa-clock"></i> ${rest.deliveryTime}</div>
                </div>
            </div>
        `).join('');
    }
}

// Load all restaurants
function loadAllRestaurants() {
    const grid = document.getElementById('allRestaurantsGrid');
    if (grid) {
        grid.innerHTML = restaurants.map(rest => `
            <div class="restaurant-card" onclick="selectRestaurant(${rest.id})">
                <div class="restaurant-img">${rest.icon}</div>
                <div class="restaurant-info">
                    <div class="restaurant-name">${rest.name}</div>
                    <div class="restaurant-cuisine">${rest.cuisine}</div>
                    <div class="restaurant-rating">
                        <span class="stars">${'★'.repeat(Math.floor(rest.rating))}${'☆'.repeat(5 - Math.floor(rest.rating))}</span>
                        <span>${rest.rating}</span>
                    </div>
                    <div class="delivery-time"><i class="fas fa-clock"></i> ${rest.deliveryTime}</div>
                </div>
            </div>
        `).join('');
    }
}

// Filter by category
function filterByCategory(category) {
    const filtered = category === 'all' ? restaurants : restaurants.filter(r => r.category === category);
    const grid = document.getElementById('allRestaurantsGrid');
    if (grid) {
        grid.innerHTML = filtered.map(rest => `
            <div class="restaurant-card" onclick="selectRestaurant(${rest.id})">
                <div class="restaurant-img">${rest.icon}</div>
                <div class="restaurant-info">
                    <div class="restaurant-name">${rest.name}</div>
                    <div class="restaurant-cuisine">${rest.cuisine}</div>
                    <div class="restaurant-rating">
                        <span class="stars">${'★'.repeat(Math.floor(rest.rating))}${'☆'.repeat(5 - Math.floor(rest.rating))}</span>
                        <span>${rest.rating}</span>
                    </div>
                    <div class="delivery-time"><i class="fas fa-clock"></i> ${rest.deliveryTime}</div>
                </div>
            </div>
        `).join('');
    }
    showSection('restaurants');
}

// Search restaurants
function searchRestaurants() {
    const searchTerm = document.getElementById('restaurantSearch').value.toLowerCase();
    const filtered = restaurants.filter(r => 
        r.name.toLowerCase().includes(searchTerm) || 
        r.cuisine.toLowerCase().includes(searchTerm)
    );
    const grid = document.getElementById('allRestaurantsGrid');
    if (grid) {
        grid.innerHTML = filtered.map(rest => `
            <div class="restaurant-card" onclick="selectRestaurant(${rest.id})">
                <div class="restaurant-img">${rest.icon}</div>
                <div class="restaurant-info">
                    <div class="restaurant-name">${rest.name}</div>
                    <div class="restaurant-cuisine">${rest.cuisine}</div>
                    <div class="restaurant-rating">
                        <span class="stars">${'★'.repeat(Math.floor(rest.rating))}${'☆'.repeat(5 - Math.floor(rest.rating))}</span>
                        <span>${rest.rating}</span>
                    </div>
                    <div class="delivery-time"><i class="fas fa-clock"></i> ${rest.deliveryTime}</div>
                </div>
            </div>
        `).join('');
    }
}

// Select restaurant for ordering
function selectRestaurant(restId) {
    currentRestaurant = restaurants.find(r => r.id === restId);
    
    // Load restaurants in select
    const select = document.getElementById('restaurantSelect');
    if (select) {
        select.value = restId;
        loadRestaurantMenu();
    }
    
    showSection('order');
    showToast(`${currentRestaurant.name} restorani tanlandi`, 'success');
}

// Load restaurant menu
function loadRestaurantMenu() {
    const restId = document.getElementById('restaurantSelect').value;
    if (!restId) {
        document.getElementById('menuItems').innerHTML = `
            <div class="select-restaurant-msg">
                <i class="fas fa-store"></i>
                <p>Iltimos, avval restoranni tanlang</p>
            </div>
        `;
        return;
    }
    
    const restaurant = restaurants.find(r => r.id == restId);
    const menu = menuData[restId];
    
    if (!menu) return;
    
    // Group by category
    const categories = {};
    menu.forEach(item => {
        if (!categories[item.category]) {
            categories[item.category] = [];
        }
        categories[item.category].push(item);
    });
    
    document.getElementById('menuItems').innerHTML = `
        <div class="restaurant-info-header">
            <h2>${restaurant.name}</h2>
            <p>${restaurant.cuisine} • ⭐ ${restaurant.rating} • 🚚 ${restaurant.deliveryTime}</p>
        </div>
        ${Object.keys(categories).map(cat => `
            <div class="menu-category">
                <h3>${cat}</h3>
                ${categories[cat].map(item => `
                    <div class="menu-item">
                        <div class="menu-item-info">
                            <h4>${item.name}</h4>
                            <div class="menu-item-desc">${item.desc}</div>
                            <div class="menu-item-price">${item.price.toLocaleString()} so'm</div>
                        </div>
                        <div class="menu-item-actions">
                            <button class="add-to-cart-btn" onclick="addToCart(${restId}, ${item.id}, '${item.name}', ${item.price})">
                                <i class="fas fa-plus"></i> Savatcha
                            </button>
                        </div>
                    </div>
                `).join('')}
            </div>
        `).join('')}
    `;
}

// Add to cart
function addToCart(restId, itemId, itemName, price) {
    const existing = cart.find(i => i.itemId === itemId);
    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            restId: restId,
            itemId: itemId,
            name: itemName,
            price: price,
            quantity: 1
        });
    }
    updateCartUI();
    showToast(`${itemName} savatchaga qo'shildi`, 'success');
}

// Update cart UI
function updateCartUI() {
    const cartCount = document.getElementById('cartCount');
    const cartItemsList = document.getElementById('cartItemsList');
    const cartSummaryItems = document.getElementById('cartSummaryItems');
    const cartTotalPrice = document.getElementById('cartTotalPrice');
    const cartSummaryTotal = document.getElementById('cartSummaryTotal');
    
    const totalItems = cart.reduce((sum, i) => sum + i.quantity, 0);
    const totalPrice = cart.reduce((sum, i) => sum + (i.price * i.quantity), 0);
    
    if (cartCount) cartCount.textContent = totalItems;
    if (cartTotalPrice) cartTotalPrice.textContent = totalPrice.toLocaleString() + ' so\'m';
    if (cartSummaryTotal) cartSummaryTotal.textContent = totalPrice.toLocaleString() + ' so\'m';
    
    if (cart.length === 0) {
        const emptyMsg = '<p class="empty-cart-msg">Savatcha bo\'sh</p>';
        if (cartItemsList) cartItemsList.innerHTML = `<div class="empty-cart"><i class="fas fa-shopping-basket"></i><p>Savatcha bo'sh</p></div>`;
        if (cartSummaryItems) cartSummaryItems.innerHTML = emptyMsg;
        return;
    }
    
    // Cart sidebar items
    if (cartItemsList) {
        cartItemsList.innerHTML = cart.map((item, idx) => `
            <div class="cart-item-summary">
                <div>
                    <strong>${item.name}</strong>
                    <div>${item.price.toLocaleString()} so'm × ${item.quantity}</div>
                </div>
                <div>
                    <strong>${(item.price * item.quantity).toLocaleString()} so'm</strong>
                    <button onclick="removeFromCart(${idx})"><i class="fas fa-trash"></i></button>
                </div>
            </div>
        `).join('');
    }
    
    // Order page cart summary
    if (cartSummaryItems) {
        cartSummaryItems.innerHTML = cart.map((item, idx) => `
            <div class="cart-item-summary">
                <div>
                    <strong>${item.name}</strong>
                    <div>${item.price.toLocaleString()} so'm × ${item.quantity}</div>
                </div>
                <div>
                    <strong>${(item.price * item.quantity).toLocaleString()} so'm</strong>
                    <button onclick="removeFromCart(${idx})"><i class="fas fa-times"></i></button>
                </div>
            </div>
        `).join('');
    }
}

// Remove from cart
function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
    showToast('Mahsulot savatchadan olib tashlandi', 'success');
}

// Submit order
let orders = JSON.parse(localStorage.getItem('food_orders')) || [];

function submitOrder() {
    if (cart.length === 0) {
        showToast('Savatcha bo\'sh! Iltimos, avval taom qo\'shing', 'error');
        return;
    }
    
    if (!currentRestaurant) {
        showToast('Iltimos, restoran tanlang', 'error');
        return;
    }
    
    const order = {
        id: 'FOOD-' + Date.now(),
        restaurant: currentRestaurant.name,
        items: [...cart],
        total: cart.reduce((sum, i) => sum + (i.price * i.quantity), 0),
        status: 'pending',
        date: new Date().toISOString(),
        estimatedDelivery: getEstimatedDeliveryTime(),
        timeline: [
            { status: 'pending', title: 'Buyurtma qabul qilindi', completed: true, time: new Date() },
            { status: 'preparing', title: 'Taom tayyorlanmoqda', completed: false, time: null },
            { status: 'delivering', title: 'Kuryer yetkazilmoqda', completed: false, time: null },
            { status: 'delivered', title: 'Yetkazib berildi', completed: false, time: null }
        ]
    };
    
    orders.push(order);
    localStorage.setItem('food_orders', JSON.stringify(orders));
    
    document.getElementById('orderNumber').textContent = order.id;
    document.getElementById('deliveryTime').textContent = order.estimatedDelivery;
    document.getElementById('successModal').classList.add('show');
    
    cart = [];
    updateCartUI();
    
    if (document.getElementById('restaurantSelect')) {
        document.getElementById('restaurantSelect').value = '';
        document.getElementById('menuItems').innerHTML = `
            <div class="select-restaurant-msg">
                <i class="fas fa-store"></i>
                <p>Iltimos, avval restoranni tanlang</p>
            </div>
        `;
    }
}

function getEstimatedDeliveryTime() {
    const times = ['25-35 daqiqa', '30-40 daqiqa', '20-30 daqiqa', '35-45 daqiqa'];
    return times[Math.floor(Math.random() * times.length)];
}

// Track order
function trackOrder() {
    const trackingNumber = document.getElementById('trackingNumber').value;
    const order = orders.find(o => o.id === trackingNumber);
    const resultDiv = document.getElementById('trackingResult');
    const orderDetailsDiv = document.getElementById('orderDetails');
    
    if (!order) {
        resultDiv.innerHTML = `
            <div style="background: #fee; padding: 20px; border-radius: 12px; color: #e74c3c;">
                <i class="fas fa-exclamation-circle"></i> Buyurtma topilmadi!
            </div>
        `;
        orderDetailsDiv.innerHTML = '';
        return;
    }
    
    resultDiv.innerHTML = `
        <div style="background: #e8f5e9; padding: 20px; border-radius: 12px;">
            <h3><i class="fas fa-utensils"></i> ${order.id}</h3>
            <p><strong>Restoran:</strong> ${order.restaurant}</p>
            <p><strong>Jami:</strong> ${order.total.toLocaleString()} so'm</p>
            <p><strong>Holati:</strong> ${getStatusText(order.status)}</p>
        </div>
    `;
    
    // Order timeline
    orderDetailsDiv.innerHTML = `
        <h3 style="margin-bottom: 20px;">Buyurtma holati</h3>
        <div class="order-status">
            <div class="status-step completed">
                <div class="status-icon"><i class="fas fa-check"></i></div>
                <div>Buyurtma qabul qilindi</div>
            </div>
            <div class="status-step ${order.status === 'preparing' ? 'active' : ''}">
                <div class="status-icon"><i class="fas fa-cooking"></i></div>
                <div>Tayyorlanmoqda</div>
            </div>
            <div class="status-step ${order.status === 'delivering' ? 'active' : ''}">
                <div class="status-icon"><i class="fas fa-motorcycle"></i></div>
                <div>Yetkazilmoqda</div>
            </div>
            <div class="status-step ${order.status === 'delivered' ? 'completed' : ''}">
                <div class="status-icon"><i class="fas fa-check-circle"></i></div>
                <div>Yetkazib berildi</div>
            </div>
        </div>
    `;
}

function getStatusText(status) {
    const statusMap = {
        pending: '⏳ Kutilmoqda',
        preparing: '🍳 Tayyorlanmoqda',
        delivering: '🛵 Yetkazilmoqda',
        delivered: '✅ Yetkazib berildi'
    };
    return statusMap[status] || status;
}

// Go to order page from cart
function goToOrder() {
    showSection('order');
    document.getElementById('cartSidebar').classList.remove('open');
}

// Cart sidebar
let cartSidebar = document.getElementById('cartSidebar');
document.getElementById('cartBtn')?.addEventListener('click', () => {
    cartSidebar?.classList.add('open');
});
document.getElementById('closeCart')?.addEventListener('click', () => {
    cartSidebar?.classList.remove('open');
});

// Load restaurant select options
function loadRestaurantSelect() {
    const select = document.getElementById('restaurantSelect');
    if (select) {
        select.innerHTML = '<option value="">Restoran tanlang...</option>' + 
            restaurants.map(r => `<option value="${r.id}">${r.name} (${r.cuisine})</option>`).join('');
    }
}

// Contact form
document.getElementById('contactForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('Xabaringiz yuborildi! Tez orada javob beramiz.', 'success');
    e.target.reset();
});

// Close modal
function closeModal() {
    document.getElementById('successModal').classList.remove('show');
}

// Toast notification
function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `<i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i><span>${message}</span>`;
    document.body.appendChild(toast);
    setTimeout(() => {
        toast.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Mobile menu
document.getElementById('mobileMenuBtn')?.addEventListener('click', () => {
    document.querySelector('.nav-menu').classList.toggle('active');
});

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadPopularRestaurants();
    loadAllRestaurants();
    loadRestaurantSelect();
    updateCartUI();
});

// Navigation event listeners
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const section = link.getAttribute('data-section');
        showSection(section);
    });
});