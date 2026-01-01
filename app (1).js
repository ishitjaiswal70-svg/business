// Data storage using localStorage
class FlowerShop {
    constructor() {
        this.flowers = this.loadFlowers();
        this.initializeSampleData();
    }

    // Load flowers from localStorage
    loadFlowers() {
        const stored = localStorage.getItem('flowers');
        return stored ? JSON.parse(stored) : [];
    }

    // Save flowers to localStorage
    saveFlowers() {
        localStorage.setItem('flowers', JSON.stringify(this.flowers));
    }

    // Initialize with sample data if empty
    initializeSampleData() {
        if (this.flowers.length === 0) {
            this.flowers = [
                {
                    id: this.generateId(),
                    name: "Red Roses Bouquet",
                    category: "roses",
                    price: 49.99,
                    description: "Classic dozen red roses, perfect for expressing love",
                    image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=500",
                    stock: 15
                },
                {
                    id: this.generateId(),
                    name: "Spring Tulips",
                    category: "tulips",
                    price: 34.99,
                    description: "Colorful tulips bringing spring vibes to your home",
                    image: "https://images.unsplash.com/photo-1520763185298-1b434c919102?w=500",
                    stock: 20
                },
                {
                    id: this.generateId(),
                    name: "Elegant Lilies",
                    category: "lilies",
                    price: 44.99,
                    description: "Beautiful white lilies for any occasion",
                    image: "https://images.unsplash.com/photo-1604762511115-c75d7a42e5ce?w=500",
                    stock: 12
                },
                {
                    id: this.generateId(),
                    name: "Exotic Orchids",
                    category: "orchids",
                    price: 59.99,
                    description: "Rare and beautiful orchids for special moments",
                    image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=500",
                    stock: 8
                },
                {
                    id: this.generateId(),
                    name: "Sunny Sunflowers",
                    category: "sunflowers",
                    price: 39.99,
                    description: "Bright sunflowers to brighten your day",
                    image: "https://images.unsplash.com/photo-1597848212624-e30e8e8dd525?w=500",
                    stock: 18
                },
                {
                    id: this.generateId(),
                    name: "Mixed Garden Bouquet",
                    category: "mixed",
                    price: 54.99,
                    description: "A beautiful arrangement of seasonal flowers",
                    image: "https://images.unsplash.com/photo-1560717789-0ac7c58ac90a?w=500",
                    stock: 10
                }
            ];
            this.saveFlowers();
        }
    }

    // Generate unique ID
    generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    }

    // Get all flowers
    getAllFlowers() {
        return this.flowers;
    }

    // Get flower by ID
    getFlowerById(id) {
        return this.flowers.find(flower => flower.id === id);
    }

    // Search and filter flowers
    searchFlowers(searchTerm, category) {
        return this.flowers.filter(flower => {
            const matchesSearch = searchTerm === '' || 
                flower.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                flower.description.toLowerCase().includes(searchTerm.toLowerCase());
            
            const matchesCategory = category === 'all' || flower.category === category;
            
            return matchesSearch && matchesCategory;
        });
    }
}

// Initialize flower shop
const shop = new FlowerShop();

// Render flowers on main page
function renderFlowers(flowers = shop.getAllFlowers()) {
    const grid = document.getElementById('flowerGrid');
    
    if (flowers.length === 0) {
        grid.innerHTML = `
            <div class="empty-state" style="grid-column: 1/-1;">
                <h3>🌺 No flowers found</h3>
                <p>Try adjusting your search or filters</p>
            </div>
        `;
        return;
    }
    
    grid.innerHTML = flowers.map(flower => `
        <div class="flower-card">
            <img src="${flower.image}" alt="${flower.name}" onerror="this.src='https://via.placeholder.com/300x250?text=Flower'">
            <div class="flower-card-content">
                <h3>${flower.name}</h3>
                <span class="category">${flower.category}</span>
                <p>${flower.description}</p>
                <div class="price">$${flower.price.toFixed(2)}</div>
                <div class="stock">
                    ${flower.stock > 0 ? `In Stock: ${flower.stock}` : 'Out of Stock'}
                </div>
            </div>
        </div>
    `).join('');
}

// Search functionality
document.getElementById('searchInput')?.addEventListener('input', (e) => {
    const searchTerm = e.target.value;
    const category = document.getElementById('categoryFilter').value;
    const filtered = shop.searchFlowers(searchTerm, category);
    renderFlowers(filtered);
});

// Filter by category
document.getElementById('categoryFilter')?.addEventListener('change', (e) => {
    const category = e.target.value;
    const searchTerm = document.getElementById('searchInput').value;
    const filtered = shop.searchFlowers(searchTerm, category);
    renderFlowers(filtered);
});

// Initial render on page load
if (document.getElementById('flowerGrid')) {
    renderFlowers();
}
