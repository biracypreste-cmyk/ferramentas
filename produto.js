document.addEventListener('DOMContentLoaded', () => {
    const { mockData, addToCart, toggleFavorite, showToast } = window.vibeTools;
    
    // Get product ID from URL
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id')) || 1;
    
    const product = mockData.products.find(p => p.id === productId);
    
    if (!product) {
        window.location.href = 'index.html';
        return;
    }
    
    // Populate product details
    document.getElementById('pageTitle').textContent = `${product.name} - Vibe Tools`;
    document.getElementById('productBrand').textContent = product.brand;
    document.getElementById('productName').textContent = product.name;
    document.getElementById('productStars').textContent = '★'.repeat(Math.floor(product.rating)) + '☆'.repeat(5 - Math.floor(product.rating));
    document.getElementById('productReviews').textContent = `(${product.reviews})`;
    document.getElementById('oldPrice').textContent = `R$ ${product.oldPrice.toFixed(2).replace('.', ',')}`;
    document.getElementById('currentPrice').textContent = `R$ ${product.price.toFixed(2).replace('.', ',')}`;
    document.getElementById('installments').textContent = product.installments + ' sem juros';
    
    // Main image
    const mainImage = document.getElementById('mainImage');
    mainImage.src = product.image;
    mainImage.alt = product.name;
    
    // Quantity controls
    let quantity = 1;
    const qtyDisplay = document.getElementById('quantity');
    
    document.getElementById('decreaseQty').addEventListener('click', () => {
        if (quantity > 1) {
            quantity--;
            qtyDisplay.textContent = quantity;
        }
    });
    
    document.getElementById('increaseQty').addEventListener('click', () => {
        if (quantity < 10) {
            quantity++;
            qtyDisplay.textContent = quantity;
        }
    });
    
    // Add to cart
    document.getElementById('addToCartBtn').addEventListener('click', () => {
        for (let i = 0; i < quantity; i++) {
            addToCart(productId);
        }
        showToast(`${quantity} ${quantity > 1 ? 'produtos adicionados' : 'produto adicionado'} ao carrinho!`, 'success');
    });
    
    // Favorite button
    const favoriteBtn = document.getElementById('favoriteBtn');
    const isFavorite = window.vibeTools.state.favorites.includes(productId);
    
    if (isFavorite) {
        favoriteBtn.querySelector('svg').setAttribute('fill', 'currentColor');
        favoriteBtn.classList.add('text-amber-500');
    }
    
    favoriteBtn.addEventListener('click', () => {
        toggleFavorite(productId);
        const svg = favoriteBtn.querySelector('svg');
        const isNowFavorite = window.vibeTools.state.favorites.includes(productId);
        svg.setAttribute('fill', isNowFavorite ? 'currentColor' : 'none');
        favoriteBtn.classList.toggle('text-amber-500', isNowFavorite);
    });
    
    // CEP mask
    const cepInput = document.getElementById('cepInput');
    IMask(cepInput, {
        mask: '00000-000'
    });
    
    // Shipping calculator
    document.getElementById('calcShipping').addEventListener('click', () => {
        const cep = cepInput.value.replace(/\D/g, '');
        if (cep.length !== 8) {
            showToast('CEP inválido', 'error');
            return;
        }
        
        const results = document.getElementById('shippingResults');
        results.innerHTML = `
            <div class="bg-gray-800 rounded-lg p-3 flex items-center justify-between">
                <div>
                    <p class="font-semibold">Sedex</p>
                    <p class="text-sm text-gray-400">Receba em até 2 dias úteis</p>
                </div>
                <span class="font-bold text-amber-500">R$ 25,90</span>
            </div>
            <div class="bg-gray-800 rounded-lg p-3 flex items-center justify-between">
                <div>
                    <p class="font-semibold">PAC</p>
                    <p class="text-sm text-gray-400">Receba em até 5 dias úteis</p>
                </div>
                <span class="font-bold text-amber-500">R$ 15,90</span>
            </div>
            <div class="bg-gradient-to-r from-amber-900 to-orange-900 rounded-lg p-3 flex items-center justify-between">
                <div>
                    <p class="font-semibold">Entrega Expressa</p>
                    <p class="text-sm text-gray-300">Receba hoje em até 2h</p>
                </div>
                <span class="font-bold text-amber-400">R$ 39,90</span>
            </div>
        `;
        results.classList.remove('hidden');
        showToast('Frete calculado com sucesso!', 'success');
    });
    
    // Tabs
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const tab = btn.dataset.tab;
            
            document.querySelectorAll('.tab-btn').forEach(b => {
                b.classList.remove('active', 'border-amber-500');
                b.classList.add('border-transparent');
            });
            
            btn.classList.add('active', 'border-amber-500');
            btn.classList.remove('border-transparent');
            
            document.querySelectorAll('.tab-content').forEach(content => {
                content.classList.add('hidden');
            });
            
            document.getElementById(tab).classList.remove('hidden');
        });
    });
    
    // Related products
    const relatedProducts = mockData.products
        .filter(p => p.id !== productId && p.category === product.category)
        .slice(0, 4);
    
    const relatedContainer = document.getElementById('relatedProducts');
    relatedProducts.forEach(p => {
        relatedContainer.innerHTML += window.vibeTools.createProductCard(p);
    });
    
    // Initialize swiper for related products
    new Swiper('.productsSwiper', {
        slidesPerView: 1.2,
        spaceBetween: 16,
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        breakpoints: {
            640: { slidesPerView: 2 },
            768: { slidesPerView: 3 },
            1024: { slidesPerView: 4 },
        },
    });
});

