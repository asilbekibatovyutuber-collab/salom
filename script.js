// Til tanlash
let currentLanguage = 'uz';

// Dark Mode Settings
const initTheme = () => {
    const savedTheme = localStorage.getItem('theme') || 'light';
    if (savedTheme === 'dark') {
        document.documentElement.classList.add('dark-mode');
        document.getElementById('themeToggle').textContent = '☀️';
    } else {
        document.documentElement.classList.remove('dark-mode');
        document.getElementById('themeToggle').textContent = '🌙';
    }
};

// Theme Toggle Function
const toggleTheme = () => {
    const html = document.documentElement;
    const themeBtn = document.getElementById('themeToggle');
    
    if (html.classList.contains('dark-mode')) {
        html.classList.remove('dark-mode');
        themeBtn.textContent = '🌙';
        localStorage.setItem('theme', 'light');
    } else {
        html.classList.add('dark-mode');
        themeBtn.textContent = '☀️';
        localStorage.setItem('theme', 'dark');
    }
};

// Theme toggle button event listener
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }
});

// Mahsulotlar ma'lumotlari (O'zbek va Rus tilida)
const productsData = {
    uz: [
        {
            id: 1,
            name: "iPhone 15 Pro",
            description: "Eng so'ngi model",
            price: 15000000,
            category: "electronics",
            stock: 5,
            emoji: "📱",
            specs: "256GB, Black, A17 Pro"
        },
        {
            id: 2,
            name: "Samsung Galaxy S24",
            description: "Quvvatli smartfon",
            price: 12000000,
            category: "electronics",
            stock: 8,
            emoji: "📱",
            specs: "512GB, Silver, Snapdragon"
        },
        {
            id: 3,
            name: "MacBook Air",
            description: "Yengil va kuchli laptop",
            price: 25000000,
            category: "electronics",
            stock: 3,
            emoji: "💻",
            specs: "M3, 16GB RAM, 512GB SSD"
        },
        {
            id: 4,
            name: "Qo'sh Erkaklar T-Shirt",
            description: "Sifatli, qulay",
            price: 150000,
            category: "clothing",
            stock: 20,
            emoji: "👕",
            specs: "100% Cotton, M-XXL"
        },
        {
            id: 5,
            name: "Jeans",
            description: "Klassik zamonaviy",
            price: 250000,
            category: "clothing",
            stock: 15,
            emoji: "👖",
            specs: "Blue Denim, 28-40 Waist"
        },
        {
            id: 6,
            name: "Ayakkabiler",
            description: "Sportli va tekin",
            price: 350000,
            category: "clothing",
            stock: 12,
            emoji: "👟",
            specs: "Size 36-47, Leather"
        },
        {
            id: 7,
            name: "O'zbek Tarixiy Kitob",
            description: "Milliy xazina",
            price: 45000,
            category: "books",
            stock: 25,
            emoji: "📚",
            specs: "300 pages, Hardcover"
        },
        {
            id: 8,
            name: "Programming ba C++",
            description: "Dasturchilar uchun",
            price: 80000,
            category: "books",
            stock: 10,
            emoji: "📖",
            specs: "500 pages, Educational"
        },
        {
            id: 9,
            name: "Uy Andijon",
            description: "Ozgi aksessuarlar",
            price: 120000,
            category: "home",
            stock: 8,
            emoji: "🛋️",
            specs: "Modern Design, 200x100cm"
        },
        {
            id: 10,
            name: "Mutbax Stol",
            description: "Sifatli va chop",
            price: 850000,
            category: "home",
            stock: 5,
            emoji: "🪑",
            specs: "Wood, 120x80cm"
        }
    ],
    ru: [
        {
            id: 1,
            name: "iPhone 15 Pro",
            description: "Новейшая модель",
            price: 15000000,
            category: "electronics",
            stock: 5,
            emoji: "📱",
            specs: "256GB, Black, A17 Pro"
        },
        {
            id: 2,
            name: "Samsung Galaxy S24",
            description: "Мощный смартфон",
            price: 12000000,
            category: "electronics",
            stock: 8,
            emoji: "📱",
            specs: "512GB, Silver, Snapdragon"
        },
        {
            id: 3,
            name: "MacBook Air",
            description: "Легкий и мощный ноутбук",
            price: 25000000,
            category: "electronics",
            stock: 3,
            emoji: "💻",
            specs: "M3, 16GB RAM, 512GB SSD"
        },
        {
            id: 4,
            name: "Мужская футболка",
            description: "Качественная и удобная",
            price: 150000,
            category: "clothing",
            stock: 20,
            emoji: "👕",
            specs: "100% Cotton, M-XXL"
        },
        {
            id: 5,
            name: "Джинсы",
            description: "Классический современный стиль",
            price: 250000,
            category: "clothing",
            stock: 15,
            emoji: "👖",
            specs: "Blue Denim, 28-40 Waist"
        },
        {
            id: 6,
            name: "Кроссовки",
            description: "Спортивные и удобные",
            price: 350000,
            category: "clothing",
            stock: 12,
            emoji: "👟",
            specs: "Size 36-47, Leather"
        },
        {
            id: 7,
            name: "Узбекская история",
            description: "Национальное сокровище",
            price: 45000,
            category: "books",
            stock: 25,
            emoji: "📚",
            specs: "300 pages, Hardcover"
        },
        {
            id: 8,
            name: "Программирование на C++",
            description: "Для программистов",
            price: 80000,
            category: "books",
            stock: 10,
            emoji: "📖",
            specs: "500 pages, Educational"
        },
        {
            id: 9,
            name: "Домашний диван",
            description: "Современные аксессуары",
            price: 120000,
            category: "home",
            stock: 8,
            emoji: "🛋️",
            specs: "Modern Design, 200x100cm"
        },
        {
            id: 10,
            name: "Кухонный стол",
            description: "Качественный и красивый",
            price: 850000,
            category: "home",
            stock: 5,
            emoji: "🪑",
            specs: "Wood, 120x80cm"
        }
    ]
};

const products = productsData.uz;

// Savatcha
let cart = [];
let currentUser = null;

// Modal elementlar
const loginModal = document.getElementById('loginModal');
const cartModal = document.getElementById('cartModal');
const productModal = document.getElementById('productModal');

// Modal yopish tugmalari
document.querySelectorAll('.close').forEach(btn => {
    btn.addEventListener('click', function() {
        this.parentElement.parentElement.style.display = 'none';
    });
});

// Modal tashqarida bosilganda yopilishi
window.addEventListener('click', function(event) {
    if (event.target === loginModal) loginModal.style.display = 'none';
    if (event.target === cartModal) cartModal.style.display = 'none';
    if (event.target === productModal) productModal.style.display = 'none';
    if (event.target === checkoutModal) checkoutModal.style.display = 'none';
});

// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const searchBar = document.querySelector('.search-bar');
const categoriesNav = document.getElementById('categoriesNav');

mobileMenuBtn.addEventListener('click', () => {
    mobileMenuBtn.classList.toggle('active');
    searchBar.classList.toggle('mobile-visible');
    categoriesNav.classList.toggle('mobile-visible');
});

// Mobile menu yopish qilish muhim joylarni bosishda
document.addEventListener('click', (e) => {
    if (!mobileMenuBtn.contains(e.target) && 
        !searchBar.contains(e.target) && 
        !categoriesNav.contains(e.target)) {
        mobileMenuBtn.classList.remove('active');
        searchBar.classList.remove('mobile-visible');
        categoriesNav.classList.remove('mobile-visible');
    }
});

// Kirish tugmasi
document.getElementById('loginBtn').addEventListener('click', () => {
    loginModal.style.display = 'block';
});

// Kirish formasini yuborish
document.getElementById('submitLogin').addEventListener('click', () => {
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();

    if (name && email && phone) {
        currentUser = { name, email, phone };
        alert(`Xush kelibsiz, ${name}!`);
        loginModal.style.display = 'none';
        document.getElementById('loginBtn').textContent = `👤 ${name}`;
        document.getElementById('name').value = '';
        document.getElementById('email').value = '';
        document.getElementById('phone').value = '';
    } else {
        alert('Iltimos, barcha maydonlarni to\'ldiring!');
    }
});

// Savatcha tugmasi
document.getElementById('cartBtn').addEventListener('click', () => {
    cartModal.style.display = 'block';
    displayCart();
});

// Qidiruv funktionaliteti
document.getElementById('searchBtn').addEventListener('click', searchProducts);
document.getElementById('searchInput').addEventListener('keyup', (e) => {
    if (e.key === 'Enter') searchProducts();
});

function searchProducts() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase().trim();
    const currentProducts = productsData[currentLanguage];
    
    if (!searchTerm) {
        displayProducts(currentProducts);
        return;
    }
    const filtered = currentProducts.filter(p => 
        p.name.toLowerCase().includes(searchTerm) ||
        p.description.toLowerCase().includes(searchTerm)
    );
    displayProducts(filtered);
}

// Kategoriyalar
document.querySelectorAll('.category-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        
        const category = this.dataset.category;
        const currentProducts = productsData[currentLanguage];
        if (category === 'all') {
            displayProducts(currentProducts);
        } else {
            const filtered = currentProducts.filter(p => p.category === category);
            displayProducts(filtered);
        }
    });
});

// Til o'tkazuvchisi
document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        document.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        
        currentLanguage = this.dataset.lang;
        
        // Qidiruv input placeholder'ini o'zgartirish
        const searchInput = document.getElementById('searchInput');
        if (currentLanguage === 'ru') {
            searchInput.placeholder = "Поиск товаров...";
        } else {
            searchInput.placeholder = "Mahsulot qidiring...";
        }
        
        // Mahsulotlarni yangilash
        displayProducts(productsData[currentLanguage]);
        
        // Savatni yangilash
        if (cart.length > 0) {
            displayCart();
        }
    });
});

// Mahsulotlarni ko'rsatish
function displayProducts(productsToShow = products) {
    const container = document.getElementById('products');
    container.innerHTML = '';

    productsToShow.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-image">${product.emoji}</div>
            <div class="product-info">
                <div class="product-name">${product.name}</div>
                <div class="product-description">${product.description}</div>
                <span class="product-category">${product.category}</span>
                <div class="product-price">${product.price.toLocaleString()} so'm</div>
                <div class="product-stock">Mavjud: ${product.stock} ta</div>
                <div class="product-actions">
                    <button class="add-to-cart">Savatga qo'sh</button>
                    <button class="view-details">Batafsil</button>
                </div>
            </div>
        `;

        const addBtn = card.querySelector('.add-to-cart');
        const detailsBtn = card.querySelector('.view-details');

        addBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            addToCart(product);
        });

        detailsBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            showProductDetails(product);
        });

        container.appendChild(card);
    });
}

// Savatga qo'shish
function addToCart(product) {
    if (!currentUser) {
        alert('Iltimos, avval akkauntga kiring!');
        loginModal.style.display = 'block';
        return;
    }

    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    updateCartCount();
    alert(`${product.name} savatga qo'shildi!`);
}

// Savatcha sonini yangilash
function updateCartCount() {
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    document.getElementById('cartCount').textContent = count;
}

// Savatcha ko'rsatish
function displayCart() {
    const cartItems = document.getElementById('cartItems');
    cartItems.innerHTML = '';

    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; color: #999;">Savatcha bo\'sh</p>';
        document.getElementById('totalPrice').textContent = '0';
        return;
    }

    let total = 0;
    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">${item.price.toLocaleString()} so'm</div>
            </div>
            <div class="cart-item-quantity">
                <button onclick="changeQuantity(${index}, -1)">-</button>
                <span>${item.quantity}</span>
                <button onclick="changeQuantity(${index}, 1)">+</button>
            </div>
            <button class="cart-item-remove" onclick="removeFromCart(${index})">Olib tashlash</button>
        `;
        cartItems.appendChild(cartItem);
    });

    document.getElementById('totalPrice').textContent = total.toLocaleString();
}

// Savatcha quantityni o'zgartirish
function changeQuantity(index, change) {
    cart[index].quantity += change;
    if (cart[index].quantity <= 0) {
        removeFromCart(index);
    } else {
        displayCart();
        updateCartCount();
    }
}

// Savatdan olib tashlash
function removeFromCart(index) {
    cart.splice(index, 1);
    displayCart();
    updateCartCount();
}

// Mahsulot detalylarini ko'rsatish
function showProductDetails(product) {
    const details = document.getElementById('productDetails');
    details.innerHTML = `
        <div class="product-detail-image">${product.emoji}</div>
        <div class="product-detail-info">
            <h3>${product.name}</h3>
            <div class="product-detail-price">${product.price.toLocaleString()} so'm</div>
            <div class="product-detail-description">${product.description}</div>
            <div class="product-detail-specs">
                <p><strong>Kategoriya:</strong> ${product.category}</p>
                <p><strong>Tavsifi:</strong> ${product.specs}</p>
                <p><strong>Mavjud:</strong> ${product.stock} ta</p>
            </div>
            <button class="detail-add-to-cart" onclick="addToCart(products.find(p => p.id === ${product.id}))">Savatga qo'sh</button>
        </div>
    `;
    productModal.style.display = 'block';
}

// Checkout Modal
const checkoutModal = document.getElementById('checkoutModal');

// Harid qilish tugmasini bosish
document.getElementById('checkoutBtn').addEventListener('click', () => {
    if (cart.length === 0) {
        alert('Savatcha bo\'sh!');
        return;
    }
    
    // Foydalanuvchi ma'lumotlarini to'ldirish
    if (currentUser) {
        document.getElementById('checkoutName').value = currentUser.name || '';
        document.getElementById('checkoutEmail').value = currentUser.email || '';
        document.getElementById('checkoutPhone').value = currentUser.phone || '';
    }
    
    // Checkout modalini ochish va savatcha modalini yopish
    cartModal.style.display = 'none';
    checkoutModal.style.display = 'block';
    
    // Buyurtma ma'lumotlarini yangilash
    updateCheckoutSummary();
});

// Checkout formasini yuborish
document.getElementById('submitCheckout').addEventListener('click', submitOrder);

function updateCheckoutSummary() {
    const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    document.getElementById('checkoutItemCount').textContent = itemCount;
    document.getElementById('checkoutTotal').textContent = total.toLocaleString() + ' so\'m';
}

function submitOrder() {
    const name = document.getElementById('checkoutName').value.trim();
    const email = document.getElementById('checkoutEmail').value.trim();
    const phone = document.getElementById('checkoutPhone').value.trim();
    const city = document.getElementById('checkoutCity').value.trim();
    const district = document.getElementById('checkoutDistrict').value.trim();
    const address = document.getElementById('checkoutAddress').value.trim();
    const paymentMethod = document.getElementById('paymentMethod').value;
    const note = document.getElementById('checkoutNote').value.trim();
    
    // Validatsiya
    if (!name || !email || !phone || !city || !address) {
        alert('❌ Iltimos, barcha majburiy maydonlarni to\'ldiring!');
        return;
    }
    
    // Email validatsiyasi
    if (!email.includes('@')) {
        alert('❌ To\'g\'ri email manzilini kiriting!');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    // Muvaffaqiyat xabari (Telegram yuborilishida)
    alert(`✅ Buyurtmangiz qabul qilindi!\n\n📦 BUYURTMA RAQAMI: ${Math.floor(Math.random() * 1000000)}\n\nJami: ${total.toLocaleString()} so'm\n\nYetkazib berish: ${city}, ${address}\n\nRaqam: ${phone}\n\n⏳ Tez orada admin siz bilan bog'lanadi!\n\nRahmat, ${name}!`);
    
    // Telegramga buyurtma xabari yuborish
    sendOrderToTelegram(name, email, phone, city, district, address, paymentMethod, note, total, itemCount);
    
    // Savatni tozalash va modallarni yopish
    cart = [];
    updateCartCount();
    checkoutModal.style.display = 'none';
    
    // Formani tozalash
    document.getElementById('checkoutCity').value = '';
    document.getElementById('checkoutDistrict').value = '';
    document.getElementById('checkoutAddress').value = '';
    document.getElementById('checkoutNote').value = '';
}

// Telegramga buyurtma ma'lumotlarini yuborish
function sendOrderToTelegram(name, email, phone, city, district, address, paymentMethod, note, total, itemCount, cart, currentLanguage = 'uz') {
    const BOT_TOKEN = "8505367720:AAEkegoUeQWWysWqgbE3U4xuQuH6_URduz4"; 
    const CHAT_ID = "7050310480";
    
    // To'lov usuli matni
    const paymentText = {
        'cash': '💵 Naqd pul (yetkazib berishda)',
        'card': '💳 Bank kartasi',
        'online': '📱 Click/Payme'
    }[paymentMethod] || '💰 Boshqa';

    // Mahsulotlar ro'yxati
    const productsList = cart.map(item => {
        const productName = item[currentLanguage]?.name || item.name;
        const itemTotal = item.price * item.quantity;
        return `• ${productName} x${item.quantity} = ${itemTotal.toLocaleString()} so'm`;
    }).join('\n');

    // Telegram xabari
    const message = `
📦 <b>YANGI BUYURTMA</b>
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
👤 Foydalanuvchi: ${name}
📧 Email: ${email}
📱 Telefon: ${phone}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📍 <b>YETKAZIB BERISH MANZILI</b>
Shahar: ${city}
Tuman: ${district}
Manzil: ${address}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🛍️ <b>MAHSULOTLAR (${itemCount} ta)</b>
${productsList}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
💰 <b>NARX</b>
Jami: ${total.toLocaleString()} so'm
💳 To'lov: ${paymentText}
${note ? `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n📝 Izoh: ${note}` : ''}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
⏰ Vaqt: ${new Date().toLocaleString('uz-UZ')}
    `;

    // Telegram API ga yuborish
    fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            chat_id: CHAT_ID,
            text: message,
            parse_mode: 'HTML'
        })
    })
    .then(response => {
        if (response.ok) {
            console.log('✅ Buyurtma Telegramga yuborildi!');
        } else {
            console.error('❌ Telegram xabari yuborilmadi. Status:', response.status);
        }
    })
    .catch(error => {
        console.error('❌ Xato:', error);
    });
}

// Harid qilish

productsData.uz
// Sahifa yuklanganda mahsulotlarni ko'rsatish
displayProducts();

// Banner Slider Functionality
let currentSlide = 0;

function changeBanner(n) {
    showBanner(currentSlide += n);
}

function currentBanner(n) {
    showBanner(currentSlide = n);
}

function showBanner(n) {
    const slides = document.querySelectorAll('.banner');
    const dots = document.querySelectorAll('.dot');
    
    if (n >= slides.length) {
        currentSlide = 0;
    }
    if (n < 0) {
        currentSlide = slides.length - 1;
    }
    
    slides.forEach(slide => slide.classList.remove('slide-active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    slides[currentSlide].classList.add('slide-active');
    dots[currentSlide].classList.add('active');
}

// Auto-slide banner every 8 seconds
setInterval(() => {
    changeBanner(1);
}, 8000);

// Newsletter subscription
document.getElementById('newsletterBtn').addEventListener('click', () => {
    const email = document.getElementById('newsletterEmail').value.trim();
    if (email && email.includes('@')) {
        alert('✅ Raxmat! Siz yangiliklar uchun obuna bo\'ldingiz.\nEmail: ' + email);
        document.getElementById('newsletterEmail').value = '';
    } else {
        alert('❌ Iltimos, to\'g\'ri email manzilni kiriting!');
    }
});

document.getElementById('newsletterEmail').addEventListener('keyup', (e) => {
    if (e.key === 'Enter') {
        document.getElementById('newsletterBtn').click();
    }
});

// Filter System
const priceFilter = document.getElementById('priceFilter');
const priceValue = document.getElementById('priceValue');
const stockFilter = document.getElementById('stockFilter');
const sortFilter = document.getElementById('sortFilter');
const resetFilter = document.getElementById('resetFilter');

let filteredProducts = [...products];
let selectedCategory = 'all';

// Update price value display
priceFilter.addEventListener('input', (e) => {
    const value = parseInt(e.target.value);
    priceValue.textContent = value.toLocaleString() + ' so\'m';
    applyFilters();
});

// Stock filter
stockFilter.addEventListener('change', applyFilters);

// Sort filter
sortFilter.addEventListener('change', applyFilters);

// Reset filters
resetFilter.addEventListener('click', () => {
    priceFilter.value = 30000000;
    priceValue.textContent = '30,000,000 so\'m';
    stockFilter.value = 'all';
    sortFilter.value = 'none';
    selectedCategory = 'all';
    
    // Reset category buttons
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.textContent.trim() === (currentLanguage === 'uz' ? 'Barchasi' : 'Все')) {
            btn.classList.add('active');
        }
    });
    
    filteredProducts = [...products];
    displayProducts(filteredProducts);
});

function applyFilters() {
    const maxPrice = parseInt(priceFilter.value);
    const stockValue = stockFilter.value;
    const sortValue = sortFilter.value;
    
    // Start with products from selected category
    let result = selectedCategory === 'all' 
        ? [...products]
        : products.filter(p => p.category === selectedCategory);
    
    // Apply price filter
    result = result.filter(p => p.price <= maxPrice);
    
    // Apply stock filter
    if (stockValue !== 'all') {
        result = result.filter(p => {
            if (stockValue === 'available') return p.stock > 0;
            if (stockValue === 'limited') return p.stock > 0 && p.stock < 5;
            return true;
        });
    }
    
    // Apply sort
    if (sortValue === 'price-low') {
        result.sort((a, b) => a.price - b.price);
    } else if (sortValue === 'price-high') {
        result.sort((a, b) => b.price - a.price);
    } else if (sortValue === 'name-az') {
        result.sort((a, b) => {
            const nameA = a[currentLanguage].name.toUpperCase();
            const nameB = b[currentLanguage].name.toUpperCase();
            return nameA.localeCompare(nameB);
        });
    } else if (sortValue === 'name-za') {
        result.sort((a, b) => {
            const nameA = a[currentLanguage].name.toUpperCase();
            const nameB = b[currentLanguage].name.toUpperCase();
            return nameB.localeCompare(nameA);
        });
    }
    
    filteredProducts = result;
    displayProducts(filteredProducts);
}

// Update category buttons to work with filters
const categoryBtns = document.querySelectorAll('.category-btn');
categoryBtns.forEach(btn => {
    btn.removeEventListener('click', categoryHandler);
    btn.addEventListener('click', categoryHandler);
});

function categoryHandler(e) {
    categoryBtns.forEach(b => b.classList.remove('active'));
    e.target.classList.add('active');
    
    const category = e.target.getAttribute('data-category') || 'all';
    selectedCategory = category;
    
    applyFilters();
    
    // Mahsulotlar bo'limiga o'tish
    setTimeout(() => {
        document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
    }, 100);
}

// Scroll qilganda header'ni yashirish
let lastScrollTop = 0;
const header = document.querySelector('header');

window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    
    if (scrollTop > lastScrollTop && scrollTop > 100) {
        // Pastga scroll - header'ni yashirish
        header.classList.add('hidden');
    } else {
        // Yuqoriga scroll - header'ni ko'rsatish
        header.classList.remove('hidden');
    }
    
    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
});