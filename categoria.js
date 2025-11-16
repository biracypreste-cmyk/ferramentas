document.addEventListener('DOMContentLoaded', () => {
    const { mockData, createProductCard, state } = window.vibeTools;
    
    const grid = document.getElementById('productsGrid');
    let filteredProducts = [...mockData.products];
    
    function renderProducts(products) {
        grid.innerHTML = products.map(product => createProductCard(product)).join('');
        
        // Add event listeners
        grid.querySelectorAll('.favorite-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                window.vibeTools.toggleFavorite(parseInt(btn.dataset.productId));
            });
        });
        
        grid.querySelectorAll('.add-to-cart-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                window.vibeTools.addToCart(parseInt(btn.dataset.productId));
            });
        });
        
        grid.querySelectorAll('.product-card').forEach(card => {
            card.addEventListener('click', () => {
                window.location.href = `produto.html?id=${card.dataset.productId}`;
            });
        });
    }
    
    // Initial render
    renderProducts(filteredProducts);
    
    // Filter functionality
    document.getElementById('applyFilters')?.addEventListener('click', () => {
        const filters = {
            price: [],
            brand: [],
            rating: []
        };
        
        document.querySelectorAll('.filter-checkbox:checked').forEach(checkbox => {
            const filterType = checkbox.dataset.filter;
            const value = checkbox.dataset.value;
            filters[filterType].push(value);
        });
        
        filteredProducts = mockData.products.filter(product => {
            // Price filter
            if (filters.price.length > 0) {
                const inPriceRange = filters.price.some(range => {
                    const [min, max] = range.split('-').map(Number);
                    return product.price >= min && product.price <= max;
                });
                if (!inPriceRange) return false;
            }
            
            // Brand filter
            if (filters.brand.length > 0 && !filters.brand.includes(product.brand)) {
                return false;
            }
            
            // Rating filter
            if (filters.rating.length > 0) {
                const minRating = Math.min(...filters.rating.map(Number));
                if (product.rating < minRating) return false;
            }
            
            return true;
        });
        
        renderProducts(filteredProducts);
        window.vibeTools.showToast(`${filteredProducts.length} produtos encontrados`, 'info');
    });
    
    // Sort functionality
    document.getElementById('sortSelect')?.addEventListener('change', (e) => {
        const sortValue = e.target.value;
        
        switch(sortValue) {
            case 'price-asc':
                filteredProducts.sort((a, b) => a.price - b.price);
                break;
            case 'price-desc':
                filteredProducts.sort((a, b) => b.price - a.price);
                break;
            case 'bestseller':
                filteredProducts.sort((a, b) => b.reviews - a.reviews);
                break;
            default:
                filteredProducts.sort((a, b) => a.id - b.id);
        }
        
        renderProducts(filteredProducts);
    });
});