// Mueblería Mari - productos.js

// Base de datos completa de productos
const allProducts = [
    // HABITACIÓN
    { id: 1, name: "Cama King Size Moderna", category: "habitacion", price: 4500, image: "imagenes/size.jpg", stock: 8 },
    { id: 2, name: "Mesa de Noche Ana", category: "habitacion", price: 850, image: "imagenes/nocheana.jpg", stock: 10},
    { id: 3, name: "Ropero 6 Puertas", category: "habitacion", price: 5200, image: "imagenes/6puertas.jpeg", stock: 5 },
    { id: 4, name: "Cómoda 4 Cajones", category: "habitacion", price: 1200, image: "imagenes/comoda.jpeg", stock: 12 },
    { id: 5, name: "Espejo de Piso", category: "habitacion", price: 680, image: "imagenes/espejo.jpg", stock: 20 },
    
    // LIVING Y SOFÁS
    { id: 6, name: "Sofá Moderno 3 Puestos", category: "living", price: 3800, image: "imagenes/sofa3.jpg", stock: 6 },
    { id: 7, name: "Poltrona Jasmin", category: "living", price: 1450, image: "imagenes/poltrona.jpg", stock: 10 },
    { id: 8, name: "Sofá Esquinero", category: "living", price: 5500, image: "imagenes/sofaesq.png", stock: 4 },
    { id: 9, name: "Sillón Reclinable", category: "living", price: 2200, image: "imagenes/sillon.jpg", stock: 8 },
    { id: 10, name: "Mesa Centro Vidrio", category: "living", price: 980, image: "imagenes/mesa.jpg", stock: 14 },
    
    // COMEDOR
    { id: 11, name: "Juego Comedor 6 Sillas", category: "comedor", price: 3200, image: "imagenes/comedor.png", stock: 7 },
    { id: 12, name: "Mesa Comedor Extensible", category: "comedor", price: 2400, image: "imagenes/comedorext.jpg", stock: 9 },
    { id: 13, name: "Bufetera", category: "comedor", price: 1800, image: "imagenes/bufetera.png", stock: 6 },
    { id: 14, name: "Silla Comedor Tapizada", category: "comedor", price: 420, image: "imagenes/sillacomedor.jpg", stock: 25 },
    { id: 15, name: "Cristalera Moderna", category: "comedor", price: 2100, image: "imagenes/cristalera.jpg", stock: 5 },
    
    // DECORACIÓN
    { id: 16, name: "Cuadro Decorativo Grande", category: "decoracion", price: 680, image: "imagenes/cuadro.jpeg", stock: 18 },
    { id: 17, name: "Espejo de Pared", category: "decoracion", price: 540, image: "imagenes/espejopared.jpg", stock: 22 },
    { id: 18, name: "Jarrón Decorativo", category: "decoracion", price: 280, image: "imagenes/jarra.jpg", stock: 30 },
    { id: 19, name: "Set de Cojines 4pz", category: "decoracion", price: 350, image: "imagenes/cogines.jpg", stock: 40 },
    { id: 20, name: "Alfombra Moderna 2x3m", category: "decoracion", price: 1200, image: "imagenes/alfombra.jpg", stock: 12 },
    
    // ILUMINACIÓN
    { id: 21, name: "Lámpara Colgante Moderna", category: "iluminacion", price: 980, image: "imagenes/lampara.jpg", stock: 15 },
    { id: 22, name: "Velador Mesa Noche", category: "iluminacion", price: 380, image: "imagenes/velador.jpeg", stock: 20 },
    { id: 23, name: "Lámpara de Pie", category: "iluminacion", price: 720, image: "imagenes/lamparapie.png", stock: 10 },
    { id: 24, name: "Candelabro 5 Luces", category: "iluminacion", price: 1200, image: "imagenes/candelabro.png", stock: 8 },
    { id: 25, name: "Aplique de Pared", category: "iluminacion", price: 450, image: "imagenes/aplique.jpg", stock: 18 },
    
    // EXTERIOR
    { id: 26, name: "Set Jardín 4 Piezas", category: "exterior", price: 2800, image: "imagenes/setjardin.jpg", stock: 6 },
    { id: 27, name: "Hamaca Paraguaya", category: "exterior", price: 650, image: "imagenes/hamaca.png", stock: 12 },
    { id: 28, name: "Mesa Exterior Plegable", category: "exterior", price: 850, image: "imagenes/mesaple.jpeg", stock: 10 },
    { id: 29, name: "Silla de Jardín", category: "exterior", price: 380, image: "imagenes/silajardin.jpg", stock: 20 },
    { id: 30, name: "Parasol Grande", category: "exterior", price: 950, image: "imagenes/parasol.jpg", stock: 8 }
];

let filteredProducts = [...allProducts];
let cart = [];

// Inicializar
document.addEventListener('DOMContentLoaded', function() {
    loadCart();
    loadFromURL();
    setupMobileMenu();
});

// Cargar desde URL
function loadFromURL() {
    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('cat');
    const search = urlParams.get('search');
    
    if (category) {
        document.getElementById('categoryFilter').value = category;
    }
    
    if (search) {
        document.getElementById('searchInput').value = decodeURIComponent(search);
    }
    
    applyFilters();
}

// Aplicar filtros
function applyFilters() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const category = document.getElementById('categoryFilter').value;
    const sortBy = document.getElementById('sortFilter').value;
    
    // Filtrar
    filteredProducts = allProducts.filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(searchTerm) ||
                            getCategoryName(product.category).toLowerCase().includes(searchTerm);
        const matchesCategory = category === 'all' || product.category === category;
        
        return matchesSearch && matchesCategory;
    });
    
    // Ordenar
    switch(sortBy) {
        case 'price-asc':
            filteredProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-desc':
            filteredProducts.sort((a, b) => b.price - a.price);
            break;
        case 'name':
            filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
            break;
        default:
            filteredProducts.sort((a, b) => a.id - b.id);
    }
    
    displayProducts();
}

// Limpiar filtros
function clearFilters() {
    document.getElementById('searchInput').value = '';
    document.getElementById('categoryFilter').value = 'all';
    document.getElementById('sortFilter').value = 'default';
    
    // Actualizar URL
    window.history.pushState({}, '', 'productos.html');
    
    applyFilters();
}

// Mostrar productos
function displayProducts() {
    const grid = document.getElementById('productsGrid');
    const count = document.getElementById('productsCount');
    const noResults = document.getElementById('noResults');
    
    if (filteredProducts.length === 0) {
        grid.innerHTML = '';
        noResults.style.display = 'block';
        count.textContent = 'No se encontraron productos';
        return;
    }
    
    noResults.style.display = 'none';
    count.textContent = `Mostrando ${filteredProducts.length} producto${filteredProducts.length !== 1 ? 's' : ''}`;
    
    grid.innerHTML = filteredProducts.map(product => {
        const stockClass = product.stock > 10 ? '' : product.stock > 0 ? 'low' : 'out';
        const stockText = product.stock > 10 ? 'En stock' : product.stock > 0 ? `Solo ${product.stock} disponibles` : 'Agotado';
        
        return `
            <div class="product-card">
                <div class="product-image">
                    <img src="${product.image}" alt="${product.name}">
                </div>
                <div class="product-info">
                    <div class="product-category">${getCategoryName(product.category)}</div>
                    <h3 class="product-name">${product.name}</h3>
                    <div class="product-stock ${stockClass}">
                        <i class="fas ${product.stock > 0 ? 'fa-check-circle' : 'fa-times-circle'}"></i>
                        ${stockText}
                    </div>
                    <div class="product-price">Bs.${product.price.toLocaleString('es-BO')}</div>
                    <button class="btn-add-cart" onclick="addToCart(${product.id})" ${product.stock === 0 ? 'disabled' : ''}>
                        <i class="fas fa-cart-plus"></i> ${product.stock === 0 ? 'Agotado' : 'Agregar al Carrito'}
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

// Obtener nombre de categoría
function getCategoryName(cat) {
    const names = {
        habitacion: 'Habitación',
        living: 'Living y Sofás',
        comedor: 'Comedor',
        decoracion: 'Decoración',
        iluminacion: 'Iluminación',
        exterior: 'Jardín y Exterior'
    };
    return names[cat] || cat;
}

// Cargar carrito
function loadCart() {
    const savedCart = localStorage.getItem('mari_cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartUI();
    }
}

// Guardar carrito
function saveCart() {
    localStorage.setItem('mari_cart', JSON.stringify(cart));
}

// Agregar al carrito
function addToCart(productId) {
    const product = allProducts.find(p => p.id === productId);
    
    if (!product || product.stock === 0) {
        showNotification('Producto no disponible', 'error');
        return;
    }
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        if (existingItem.quantity >= product.stock) {
            showNotification('No hay más stock disponible', 'warning');
            return;
        }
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
    const product = allProducts.find(p => p.id === productId);
    
    if (!item) return;
    
    item.quantity += change;
    
    if (item.quantity <= 0) {
        removeFromCart(productId);
        return;
    }
    
    if (item.quantity > product.stock) {
        item.quantity = product.stock;
        showNotification('Stock máximo alcanzado', 'warning');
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