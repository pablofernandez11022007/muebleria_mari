// Mueblería Mari - checkout.js

let cart = [];
const SHIPPING_COST = 0; // Envío gratis
const WHATSAPP_NUMBER = '59171609949';

// Inicializar
document.addEventListener('DOMContentLoaded', function() {
    loadCart();
    displayOrderSummary();
    
    // Verificar si el carrito está vacío
    if (cart.length === 0) {
        alert('Tu carrito está vacío. Serás redirigido a la página de productos.');
        window.location.href = 'productos.html';
    }
});

// Cargar carrito
function loadCart() {
    const savedCart = localStorage.getItem('mari_cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }
}

// Mostrar resumen del pedido
function displayOrderSummary() {
    const summaryItems = document.getElementById('summaryItems');
    const subtotalAmount = document.getElementById('subtotalAmount');
    const shippingAmount = document.getElementById('shippingAmount');
    const totalAmount = document.getElementById('totalAmount');
    
    if (!summaryItems) return;
    
    if (cart.length === 0) {
        summaryItems.innerHTML = '<p style="text-align: center; color: #999; padding: 20px;">No hay productos</p>';
        return;
    }
    
    // Calcular totales
    let subtotal = 0;
    
    // Generar HTML de items
    summaryItems.innerHTML = cart.map(item => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;
        
        return `
            <div class="summary-item">
                <div class="item-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="item-details">
                    <div class="item-name">${item.name}</div>
                    <div class="item-quantity">Cantidad: ${item.quantity}</div>
                </div>
                <div class="item-price">
                    Bs.${itemTotal.toLocaleString('es-BO')}
                </div>
            </div>
        `;
    }).join('');
    
    // Actualizar totales
    const total = subtotal + SHIPPING_COST;
    
    if (subtotalAmount) subtotalAmount.textContent = `Bs.${subtotal.toLocaleString('es-BO', {minimumFractionDigits: 2})}`;
    if (shippingAmount) shippingAmount.textContent = SHIPPING_COST === 0 ? 'Gratis' : `Bs.${SHIPPING_COST.toLocaleString('es-BO', {minimumFractionDigits: 2})}`;
    if (totalAmount) totalAmount.textContent = `Bs.${total.toLocaleString('es-BO', {minimumFractionDigits: 2})}`;
}

// Manejar pago por QR
function handleQRPayment() {
    showNotification('El pago por QR estará disponible próximamente', 'info');
}

// Manejar pago con tarjeta
function handleCardPayment() {
    showNotification('El pago con tarjeta estará disponible próximamente', 'info');
}

// Manejar pago por WhatsApp
function handleWhatsAppPayment() {
    if (cart.length === 0) {
        showNotification('Tu carrito está vacío', 'warning');
        return;
    }
    
    // Crear mensaje para WhatsApp
    let message = '🏠 *MUEBLERÍA MARI* 🏠\n\n';
    message += '📋 *NUEVO PEDIDO*\n';
    message += '━━━━━━━━━━━━━━━━━━━\n\n';
    
    message += '🛋️ *Productos:*\n\n';
    
    let subtotal = 0;
    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;
        
        message += `${index + 1}. *${item.name}*\n`;
        message += `   • Cantidad: ${item.quantity}\n`;
        message += `   • Precio unitario: Bs.${item.price.toLocaleString('es-BO')}\n`;
        message += `   • Subtotal: Bs.${itemTotal.toLocaleString('es-BO')}\n\n`;
    });
    
    message += '━━━━━━━━━━━━━━━━━━━\n\n';
    message += '💰 *RESUMEN DEL PEDIDO:*\n\n';
    message += `Subtotal: Bs.${subtotal.toLocaleString('es-BO')}\n`;
    message += `Envío: ${SHIPPING_COST === 0 ? 'GRATIS ✨' : 'Bs.' + SHIPPING_COST.toLocaleString('es-BO')}\n`;
    message += `━━━━━━━━━━━━━━━━━━━\n`;
    message += `*TOTAL: Bs.${(subtotal + SHIPPING_COST).toLocaleString('es-BO')}*\n\n`;
    
    message += '📍 *Información de Entrega:*\n';
    message += '_Por favor, proporciona:_\n';
    message += '• Nombre completo\n';
    message += '• Dirección de entrega\n';
    message += '• Teléfono de contacto\n';
    message += '• Zona/Barrio\n\n';
    
    message += '¡Gracias por tu compra! 😊\n';
    message += '_En breve te contactaremos para confirmar tu pedido._';
    
    // Codificar mensaje y crear URL de WhatsApp
    const encodedMessage = encodeURIComponent(message);
    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
    
    // Abrir WhatsApp en nueva ventana
    window.open(whatsappURL, '_blank');
    
    // Mostrar confirmación
    showNotification('Redirigiendo a WhatsApp...', 'success');
    
    // Preguntar si desea limpiar el carrito
    setTimeout(() => {
        if (confirm('¿Deseas vaciar tu carrito después de enviar el pedido?')) {
            localStorage.removeItem('mari_cart');
            cart = [];
            
            showNotification('Pedido enviado. Redirigiendo...', 'success');
            
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 2000);
        }
    }, 1500);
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
        padding: 18px 30px;
        border-radius: 10px;
        z-index: 3000;
        display: flex;
        align-items: center;
        gap: 12px;
        font-weight: 600;
        font-size: 1.05rem;
        box-shadow: 0 8px 25px rgba(0,0,0,0.3);
        animation: slideIn 0.3s ease;
        max-width: 400px;
    `;
    
    notification.innerHTML = `<i class="fas ${icons[type]}"></i> ${message}`;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 4000);
}

// Estilos de animación
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { 
            transform: translateX(100%);
            opacity: 0;
        }
        to { 
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOut {
        from { 
            transform: translateX(0);
            opacity: 1;
        }
        to { 
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);