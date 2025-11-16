document.addEventListener('DOMContentLoaded', () => {
    const { state, showToast } = window.vibeTools;
    
    if (state.cart.length === 0) {
        window.location.href = 'carrinho.html';
        return;
    }
    
    // Input masks
    IMask(document.getElementById('cpfInput'), {
        mask: '000.000.000-00'
    });
    
    IMask(document.getElementById('phoneInput'), {
        mask: '(00) 00000-0000'
    });
    
    IMask(document.getElementById('cepCheckout'), {
        mask: '00000-000'
    });
    
    // Render order items
    const orderItems = document.getElementById('orderItems');
    orderItems.innerHTML = state.cart.map(item => `
        <div class="flex gap-3">
            <img src="${item.image}" alt="${item.name}" class="w-16 h-20 object-cover rounded">
            <div class="flex-1 text-sm">
                <p class="font-medium">${item.name}</p>
                <p class="text-gray-400">Qtd: ${item.quantity}</p>
                <p class="text-amber-500 font-bold">R$ ${(item.price * item.quantity).toFixed(2).replace('.', ',')}</p>
            </div>
        </div>
    `).join('');
    
    // Calculate totals
    const subtotal = state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal >= 199 ? 0 : 25.90;
    let discount = 0;
    
    document.getElementById('checkoutSubtotal').textContent = `R$ ${subtotal.toFixed(2).replace('.', ',')}`;
    document.getElementById('checkoutShipping').textContent = shipping === 0 ? 'Grátis' : `R$ ${shipping.toFixed(2).replace('.', ',')}`;
    
    // Payment method change
    document.querySelectorAll('input[name="payment"]').forEach(radio => {
        radio.addEventListener('change', (e) => {
            if (e.target.value === 'pix' || e.target.value === 'boleto') {
                discount = subtotal * 0.05;
            } else {
                discount = 0;
            }
            updateTotal();
        });
    });
    
    function updateTotal() {
        const total = subtotal + shipping - discount;
        document.getElementById('checkoutDiscount').textContent = `-R$ ${discount.toFixed(2).replace('.', ',')}`;
        document.getElementById('checkoutTotal').textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;
    }
    
    updateTotal();
    
    // Form submission
    document.getElementById('checkoutForm').addEventListener('submit', (e) => {
        e.preventDefault();
        
        const paymentMethod = document.querySelector('input[name="payment"]:checked');
        if (!paymentMethod) {
            showToast('Selecione uma forma de pagamento', 'error');
            return;
        }
        
        // Simulate order processing
        showToast('Processando pedido...', 'info');
        
        setTimeout(() => {
            state.cart = [];
            localStorage.setItem('cart', JSON.stringify(state.cart));
            window.vibeTools.updateCartCount();
            
            showToast('Pedido realizado com sucesso!', 'success');
            
            setTimeout(() => {
                window.location.href = 'conta.html';
            }, 2000);
        }, 2000);
    });
});

