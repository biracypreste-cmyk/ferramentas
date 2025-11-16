document.addEventListener('DOMContentLoaded', () => {
    const { mockData, state, toggleFavorite } = window.vibeTools;
    
    // Tab switching
    document.querySelectorAll('.account-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            const targetTab = tab.dataset.tab;
            
            // Update active tab
            document.querySelectorAll('.account-tab').forEach(t => t.classList.remove('active', 'bg-amber-500', 'text-black'));
            tab.classList.add('active', 'bg-amber-500', 'text-black');
            
            // Show target panel
            document.querySelectorAll('.tab-panel').forEach(panel => panel.classList.add('hidden'));
            document.getElementById(targetTab).classList.remove('hidden');
        });
    });
    
    // Render favorites
    const favoritesList = document.getElementById('favoritesList');
    const favoriteProducts = mockData.products.filter(p => state.favorites.includes(p.id));
    
    if (favoriteProducts.length > 0) {
        favoritesList.innerHTML = favoriteProducts.map(product => `
            <div class="bg-gray-800 rounded-lg overflow-hidden">
                <img src="${product.image}" alt="${product.name}" class="w-full h-48 object-cover">
                <div class="p-4">
                    <p class="text-sm text-gray-400 mb-1">${product.brand}</p>
                    <h3 class="font-semibold mb-2">${product.name}</h3>
                    <p class="text-xl font-bold text-amber-500 mb-4">R$ ${product.price.toFixed(2).replace('.', ',')}</p>
                    <div class="flex gap-2">
                        <a href="produto.html?id=${product.id}" class="flex-1 bg-amber-500 hover:bg-amber-600 text-black py-2 rounded-lg font-semibold text-center transition">
                            Ver Produto
                        </a>
                        <button class="remove-favorite bg-gray-700 hover:bg-red-900 text-white px-4 py-2 rounded-lg transition" data-id="${product.id}">
                            🗑️
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
        
        // Add remove listeners
        document.querySelectorAll('.remove-favorite').forEach(btn => {
            btn.addEventListener('click', () => {
                toggleFavorite(parseInt(btn.dataset.id));
                location.reload();
            });
        });
    } else {
        favoritesList.innerHTML = `
            <div class="col-span-2 text-center py-12">
                <p class="text-gray-400 mb-6">Você ainda não tem favoritos</p>
                <a href="index.html" class="cta-button inline-block">Explorar Produtos</a>
            </div>
        `;
    }
});

