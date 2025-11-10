// Mueblería Mari - inicio.js

// Base de datos de productos
const allProducts = [
    // HABITACIÓN
    { id: 1, name: "Cama King Size Moderna", category: "habitacion", price: 4500, image: "imagenes/size.jpg", featured: true },
    { id: 2, name: "Mesa de Noche Ana", category: "habitacion", price: 850, image: "imagenes/nocheana.jpg", featured: true },
    { id: 3, name: "Ropero 6 Puertas", category: "habitacion", price: 5200, image: "imagenes/6puertas.jpeg" },
    { id: 4, name: "Cómoda 4 Cajones", category: "habitacion", price: 1200, image: "imagenes/comoda.jpeg" },
    
    // LIVING Y SOFÁS
    { id: 5, name: "Sofá Moderno 3 Puestos", category: "living", price: 3800, image: "imagenes/sofa3.jpg", featured: true },
    { id: 6, name: "Poltrona Jasmin", category: "living", price: 1450, image: "imagenes/poltrona.jpg", featured: true },
    { id: 7, name: "Sofá Esquinero", category: "living", price: 5500, image: "imagenes/sofaesq.png" },
    { id: 8, name: "Sillón Reclinable", category: "living", price: 2200, image: "imagenes/sillon.jpg" },
    
    // COMEDOR
    { id: 9, name: "Juego Comedor 6 Sillas", category: "comedor", price: 3200, image: "imagenes/comedor.png", featured: true },
    { id: 10, name: "Mesa Comedor Extensible", category: "comedor", price: 2400, image: "imagenes/comedorext.jpg" },
    { id: 11, name: "Bufetera Moderna", category: "comedor", price: 1800, image: "imagenes/bufetera.png" },
    { id: 12, name: "Silla Comedor Tapizada", category: "comedor", price: 420, image: "imagenes/sillacomedor.jpg" },
    
    // DECORACIÓN
    { id: 13, name: "Cuadro Decorativo Grande", category: "decoracion", price: 680, image: "imagenes/cuadro.jpeg", featured: true },
    { id: 14, name: "Espejo de Pared", category: "decoracion", price: 540, image: "imagenes/espejopared.jpg" },
    { id: 15, name: "Jarrón Decorativo", category: "decoracion", price: 280, image: "imagenes/jarra.jpg" },
    { id: 16, name: "Set de Cojines", category: "decoracion", price: 350, image: "imagenes/cogines.jpg" },
    
    // ILUMINACIÓN
    { id: 17, name: "Lámpara Colgante Moderna", category: "iluminacion", price: 980, image: "imagenes/lampara.jpg", featured: true },
    { id: 18, name: "Velador Mesa Noche", category: "iluminacion", price: 380, image: "imagenes/velador.jpeg" },
    { id: 19, name: "Lámpara de Pie", category: "iluminacion", price: 720, image: "imagenes/lamparapie.png" },
    { id: 20, name: "Candelabro 5 Luces", category: "iluminacion", price: 1200, image: "imagenes/candelabro.png" },
    
    // EXTERIOR
    { id: 21, name: "Set Jardín 4 Piezas", category: "exterior", price: 2800, image: "imagenes/setjardin.jpg" },
    { id: 22, name: "Hamaca Paraguaya", category: "exterior", price: 650, image: "imagenes/hamaca.png" },
    { id: 23, name: "Mesa Exterior Plegable", category: "exterior", price: 850, image: "imagenes/mesaple.jpeg" },
    { id: 24, name: "Silla de Jardín", category: "exterior", price: 380, image: "imagenes/silajardin.jpg" }
];

let cart = [];

// Inicializar al cargar
document.addEventListener('DOMContentLoaded', function() {
    loadCart();
    loadFeaturedProducts();
    setupMobileMenu();
    setupAnimations();
});

// Cargar productos destacados
function loadFeaturedProducts() {
    const grid = document.getElementById('featuredProducts');
    if (!grid) return;
    
    const featured = allProducts.filter(p => p.featured).slice(0, 6);
    
    grid.innerHTML = featured.map(product => `
        <div class="product-card">
            <div class="product-image">
                <span class="product-badge">Destacado</span>
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info">
                <div class="product-category">${getCategoryName(product.category)}</div>
                <h3 class="product-name">${product.name}</h3>
                <div class="product-price">Bs.${product.price.toLocaleString('es-BO')}</div>
                <button class="btn-add-cart" onclick="addToCart(${product.id})">
                    <i class="fas fa-cart-plus"></i> Agregar al Carrito
                </button>
            </div>
        </div>
    `).join('');
}

// Obtener nombre de categoría
function getCategoryName(cat) {
    const names = {
        habitacion: 'Habitación',
        living: 'Living',
        comedor: 'Comedor',
        decoracion: 'Decoración',
        iluminacion: 'Iluminación',
        exterior: 'Jardín'
    };
    return names[cat] || cat;
}

// Cargar carrito desde localStorage
function loadCart() {
    const savedCart = localStorage.getItem('mari_cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartUI();
    }
}

// Guardar carrito en localStorage
function saveCart() {
    localStorage.setItem('mari_cart', JSON.stringify(cart));
}

// Agregar producto al carrito
function addToCart(productId) {
    const product = allProducts.find(p => p.id === productId);
    
    if (!product) {
        showNotification('Producto no encontrado', 'error');
        return;
    }
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    saveCart();
    updateCartUI();
    showNotification('Producto agregado al carrito', 'success');
}

// Actualizar UI del carrito
function updateCartUI() {
    const badge = document.getElementById('cartBadge');
    const body = document.getElementById('cartBody');
    const total = document.getElementById('cartTotal');
    
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    if (badge) badge.textContent = totalItems;
    if (total) total.textContent = `Bs.${totalPrice.toLocaleString('es-BO', {minimumFractionDigits: 2})}`;
    
    if (!body) return;
    
    if (cart.length === 0) {
        body.innerHTML = `
            <div class="cart-empty">
                <i class="fas fa-shopping-cart"></i>
                <p>Tu carrito está vacío</p>
            </div>
        `;
        return;
    }
    
    body.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="cart-item-details">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">Bs.${(item.price * item.quantity).toLocaleString('es-BO')}</div>
                <div class="cart-item-controls">
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">
                        <i class="fas fa-minus"></i>
                    </button>
                    <span>${item.quantity}</span>
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">
                        <i class="fas fa-plus"></i>
                    </button>
                    <button class="remove-btn" onclick="removeFromCart(${item.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Actualizar cantidad
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;
    
    item.quantity += change;
    
    if (item.quantity <= 0) {
        removeFromCart(productId);
        return;
    }
    
    saveCart();
    updateCartUI();
}

// Eliminar del carrito
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartUI();
    showNotification('Producto eliminado', 'info');
}

// Abrir carrito
function openCart() {
    document.getElementById('cartSidebar').classList.add('active');
    document.getElementById('cartOverlay').classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Cerrar carrito
function closeCart() {
    document.getElementById('cartSidebar').classList.remove('active');
    document.getElementById('cartOverlay').classList.remove('active');
    document.body.style.overflow = '';
}

// Ir al checkout
function goToCheckout() {
    if (cart.length === 0) {
        showNotification('Tu carrito está vacío', 'warning');
        return;
    }
    window.location.href = 'checkout.html';
}

// Buscar productos
function searchProducts() {
    const searchTerm = document.getElementById('searchInput').value.trim();
    if (searchTerm) {
        window.location.href = `productos.html?search=${encodeURIComponent(searchTerm)}`;
    }
}

// Enter en búsqueda
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                searchProducts();
            }
        });
    }
});

// Menú móvil
function setupMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navList = document.getElementById('navList');
    
    if (mobileMenuBtn && navList) {
        mobileMenuBtn.addEventListener('click', function() {
            navList.classList.toggle('active');
            const icon = this.querySelector('i');
            if (icon.classList.contains('fa-bars')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }
}

// Animaciones de scroll
function setupAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1
    });
    
    document.querySelectorAll('.feature-item, .category-card, .product-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'all 0.5s ease';
        observer.observe(el);
    });
}

// Mostrar notificación
function showNotification(message, type = 'info') {
    const colors = {
        success: '#28a745',
        error: '#dc3545',
        warning: '#ffc107',
        info: '#17a2b8'
    };
    
    const icons = {
        success: 'fa-check-circle',
        error: 'fa-times-circle',
        warning: 'fa-exclamation-triangle',
        info: 'fa-info-circle'
    };
    
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${colors[type]};
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        z-index: 3000;
        display: flex;
        align-items: center;
        gap: 10px;
        font-weight: 600;
        box-shadow: 0 5px 20px rgba(0,0,0,0.3);
        animation: slideIn 0.3s ease;
        max-width: 350px;
    `;
    
    notification.innerHTML = `<i class="fas ${icons[type]}"></i> ${message}`;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Estilos de animación
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);