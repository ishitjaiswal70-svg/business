// Admin Console JavaScript
class FlowerAdmin {
    constructor() {
        this.flowers = this.loadFlowers();
        this.editingId = null;
        this.initializeEventListeners();
        this.renderFlowerList();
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

    // Generate unique ID
    generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    }

    // Initialize event listeners
    initializeEventListeners() {
        document.getElementById('flowerForm').addEventListener('submit', (e) => this.handleSubmit(e));
        document.getElementById('cancelBtn').addEventListener('click', () => this.resetForm());
        document.getElementById('adminSearch').addEventListener('input', (e) => this.handleSearch(e));
    }

    // Handle form submission
    handleSubmit(e) {
        e.preventDefault();

        const flowerData = {
            id: this.editingId || this.generateId(),
            name: document.getElementById('flowerName').value.trim(),
            category: document.getElementById('flowerCategory').value,
            price: parseFloat(document.getElementById('flowerPrice').value),
            description: document.getElementById('flowerDescription').value.trim(),
            image: document.getElementById('flowerImage').value.trim(),
            stock: parseInt(document.getElementById('flowerStock').value)
        };

        if (this.editingId) {
            // Update existing flower
            const index = this.flowers.findIndex(f => f.id === this.editingId);
            if (index !== -1) {
                this.flowers[index] = flowerData;
                this.showNotification('Flower updated successfully!', 'success');
            }
        } else {
            // Add new flower
            this.flowers.push(flowerData);
            this.showNotification('Flower added successfully!', 'success');
        }

        this.saveFlowers();
        this.resetForm();
        this.renderFlowerList();
    }

    // Edit flower
    editFlower(id) {
        const flower = this.flowers.find(f => f.id === id);
        if (!flower) return;

        this.editingId = id;
        document.getElementById('formTitle').textContent = 'Edit Flower';
        document.getElementById('submitBtn').textContent = 'Update Flower';
        document.getElementById('flowerId').value = flower.id;
        document.getElementById('flowerName').value = flower.name;
        document.getElementById('flowerCategory').value = flower.category;
        document.getElementById('flowerPrice').value = flower.price;
        document.getElementById('flowerDescription').value = flower.description;
        document.getElementById('flowerImage').value = flower.image;
        document.getElementById('flowerStock').value = flower.stock;

        // Scroll to form
        document.querySelector('.admin-form-section').scrollIntoView({ behavior: 'smooth' });
    }

    // Delete flower
    deleteFlower(id) {
        if (!confirm('Are you sure you want to delete this flower?')) return;

        const index = this.flowers.findIndex(f => f.id === id);
        if (index !== -1) {
            this.flowers.splice(index, 1);
            this.saveFlowers();
            this.renderFlowerList();
            this.showNotification('Flower deleted successfully!', 'success');
        }
    }

    // Reset form
    resetForm() {
        this.editingId = null;
        document.getElementById('formTitle').textContent = 'Add New Flower';
        document.getElementById('submitBtn').textContent = 'Add Flower';
        document.getElementById('flowerForm').reset();
        document.getElementById('flowerId').value = '';
    }

    // Handle search
    handleSearch(e) {
        const searchTerm = e.target.value.toLowerCase();
        this.renderFlowerList(searchTerm);
    }

    // Render flower list
    renderFlowerList(searchTerm = '') {
        const flowerList = document.getElementById('flowerList');
        const totalCount = document.getElementById('totalCount');

        let filtered = this.flowers;
        if (searchTerm) {
            filtered = this.flowers.filter(flower => 
                flower.name.toLowerCase().includes(searchTerm) ||
                flower.category.toLowerCase().includes(searchTerm) ||
                flower.description.toLowerCase().includes(searchTerm)
            );
        }

        totalCount.textContent = this.flowers.length;

        if (filtered.length === 0) {
            flowerList.innerHTML = `
                <div class="empty-state">
                    <h3>🌺 No flowers found</h3>
                    <p>${searchTerm ? 'Try a different search term' : 'Add your first flower using the form'}</p>
                </div>
            `;
            return;
        }

        flowerList.innerHTML = filtered.map(flower => `
            <div class="flower-item" data-id="${flower.id}">
                <img src="${flower.image}" alt="${flower.name}" class="flower-item-image" onerror="this.src='https://via.placeholder.com/100?text=No+Image'">
                <div class="flower-item-details">
                    <h3>${flower.name}</h3>
                    <span class="category">${flower.category}</span>
                    <p>${flower.description}</p>
                    <div class="price">$${flower.price.toFixed(2)}</div>
                    <div class="stock">Stock: ${flower.stock}</div>
                </div>
                <div class="flower-item-actions">
                    <button class="btn btn-edit" onclick="admin.editFlower('${flower.id}')">
                        ✏️ Edit
                    </button>
                    <button class="btn btn-delete" onclick="admin.deleteFlower('${flower.id}')">
                        🗑️ Delete
                    </button>
                </div>
            </div>
        `).join('');
    }

    // Show notification
    showNotification(message, type = 'success') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 1rem 2rem;
            background: ${type === 'success' ? '#4caf50' : '#f44336'};
            color: white;
            border-radius: 5px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            z-index: 9999;
            animation: slideIn 0.3s ease-out;
        `;
        notification.textContent = message;

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease-out';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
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
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Initialize admin console
const admin = new FlowerAdmin();
