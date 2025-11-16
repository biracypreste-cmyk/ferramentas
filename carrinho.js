document.addEventListener('DOMContentLoaded', () => {
    const { state, showToast } = window.vibeTools;
    
    renderCart();
    
    function renderCart() {
        const cartItems = document.getElementById('cartItems');
        const emptyCart = document.getElementById('emptyCart');
        
        if (state.cart.length === 0) {
            cartItems.classList.add('hidden');
            emptyCart.classList.remove('hidden');
            return;
        }
        
        cartItems.classList.remove('hidden');
        emptyCart.classList.add('hidden');
        
        cartItems.innerHTML = state.cart.map(item => `
            <div class="bg-gray-900 rounded-xl p-6 flex gap-6" data-item-id="${item.id}">
                <img src="${item.image}" alt="${item.name}" class="w-24 h-32 object-cover rounded-lg">
                <div class="flex-1">
                    <h3 class="font-semibold text-lg mb-2">${item.name}</h3>
                    <p class="text-sm text-gray-400 mb-4">${item.brand}</p>
                    <div class="flex items-center justify-between">
                        <div class="flex items-center gap-3 bg-gray-800 rounded-lg px-3 py-2">
                            <button class="decrease-qty text-xl hover:text-amber-500 transition" data-id="${item.id}">−</button>
                            <span class="text-lg font-semibold w-8 text-center">${item.quantity}</span>
                            <button class="increase-qty text-xl hover:text-amber-500 transition" data-id="${item.id}">+</button>
                        </div>
                        <div class="text-right">
                            <p class="text-2xl font-bold text-amber-500">R$ ${(item.price * item.quantity).toFixed(2).replace('.', ',')}</p>
                            <p class="text-sm text-gray-400">R$ ${item.price.toFixed(2).replace('.', ',')} cada</p>
                        </div>
                    </div>
                </div>
                <button class="remove-item text-gray-400 hover:text-red-500 transition" data-id="${item.id}">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                    </svg>
                </button>
            </div>
        `).join('');
        
        // Add event listeners
        document.querySelectorAll('.increase-qty').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = parseInt(btn.dataset.id);
                const item = state.cart.find(i => i.id === id);
                if (item && item.quantity < 10) {
                    item.quantity++;
                    saveCart();
                    renderCart();
                }
            });
        });
        
        document.querySelectorAll('.decrease-qty').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = parseInt(btn.dataset.id);
                const item = state.cart.find(i => i.id === id);
                if (item && item.quantity > 1) {
                    item.quantity--;
                    saveCart();
                    renderCart();
                }
            });
        });
        
        document.querySelectorAll('.remove-item').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = parseInt(btn.dataset.id);
                state.cart = state.cart.filter(i => i.id !== id);
                saveCart();
                renderCart();
                showToast('Produto removido do carrinho', 'info');
            });
        });
        
        updateSummary();
    }
    
    function updateSummary() {
        const subtotal = state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const pixDiscount = subtotal * 0.05;
        const total = subtotal - pixDiscount;
        
        document.getElementById('subtotal').textContent = `R$ ${subtotal.toFixed(2).replace('.', ',')}`;
        document.getElementById('pixDiscount').textContent = `-R$ ${pixDiscount.toFixed(2).replace('.', ',')}`;
        document.getElementById('total').textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;
    }
    
    function saveCart() {
        localStorage.setItem('cart', JSON.stringify(state.cart));
        window.vibeTools.updateCartCount();
    }
    
    document.getElementById('checkoutBtn').addEventListener('click', () => {
        if (state.cart.length > 0) {
            window.location.href = 'checkout.html';
        }
    });
});

