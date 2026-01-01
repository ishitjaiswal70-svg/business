# 🌸 Flower Shop with Admin Console

A beautiful, fully-functional flower shop website with a complete admin console for managing flower listings. Built with HTML, CSS, and vanilla JavaScript.

## ✨ Features

### Customer-Facing Features
- 📱 Responsive design that works on all devices
- 🔍 Search functionality to find flowers quickly
- 🏷️ Category filtering (Roses, Tulips, Lilies, Orchids, Sunflowers, Mixed Bouquets)
- 🎨 Beautiful, modern UI with smooth animations
- 📊 Real-time stock information

### Admin Console Features
- ➕ **Add New Flowers** - Create new flower listings with all details
- ✏️ **Edit Existing Flowers** - Update prices, descriptions, stock, and images
- 🗑️ **Delete Flowers** - Remove flowers from the catalog
- 💰 **Price Management** - Easily change flower prices
- 📦 **Stock Management** - Track and update inventory
- 🔍 **Search Functionality** - Quickly find flowers to manage
- 📈 **Statistics Dashboard** - View total listings count
- 💾 **Local Storage** - All data persists in browser storage

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No server or database required - runs entirely in the browser!

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/flower-shop-admin.git
   cd flower-shop-admin
   ```

2. **Open in browser**
   - Simply open `index.html` in your web browser
   - Or use a local server:
     ```bash
     # Using Python 3
     python -m http.server 8000
     
     # Using Node.js
     npx serve
     ```

3. **Access the application**
   - Main Shop: `http://localhost:8000/index.html`
   - Admin Console: `http://localhost:8000/admin.html`

## 📁 Project Structure

```
flower-shop-admin/
├── index.html          # Main shop page
├── admin.html          # Admin console page
├── styles.css          # All styling
├── app.js             # Main shop functionality
├── admin.js           # Admin console functionality
└── README.md          # This file
```

## 🎯 How to Use

### Customer Side (index.html)
1. Browse through beautiful flower collections
2. Use the search bar to find specific flowers
3. Filter by category using the dropdown
4. View prices and stock availability

### Admin Side (admin.html)
1. **Adding a Flower:**
   - Fill in all the required fields in the form
   - Click "Add Flower"
   - The flower will appear in the listing

2. **Editing a Flower:**
   - Find the flower in the list
   - Click the "Edit" button
   - Modify the details in the form
   - Click "Update Flower"

3. **Changing Price:**
   - Click "Edit" on the flower
   - Update the price field
   - Click "Update Flower"

4. **Deleting a Flower:**
   - Click the "Delete" button on the flower
   - Confirm the deletion
   - The flower will be removed

5. **Searching:**
   - Use the search bar to filter flowers by name, category, or description

## 🎨 Customization

### Colors
Edit the CSS variables in `styles.css`:
```css
:root {
    --primary-color: #e91e63;      /* Main pink color */
    --secondary-color: #9c27b0;    /* Purple accent */
    --success-color: #4caf50;      /* Green for prices */
    --danger-color: #f44336;       /* Red for delete */
    --warning-color: #ff9800;      /* Orange for edit */
}
```

### Sample Data
Modify the `initializeSampleData()` function in `app.js` to change default flowers.

## 💾 Data Storage

All data is stored in the browser's `localStorage`. This means:
- ✅ No database required
- ✅ Data persists between sessions
- ✅ Works offline
- ⚠️ Data is browser-specific (clearing browser data will reset the shop)

## 🌐 Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)

## 📱 Responsive Design

The application is fully responsive and works on:
- 📱 Mobile phones (320px and up)
- 📱 Tablets (768px and up)
- 💻 Laptops (1024px and up)
- 🖥️ Desktops (1200px and up)

## 🔒 Security Notes

This is a front-end only application suitable for:
- Learning purposes
- Prototyping
- Local business management
- Demo applications

**For production use**, consider adding:
- Backend API
- Database integration
- User authentication
- Role-based access control
- Image hosting service

## 🛠️ Technologies Used

- **HTML5** - Structure
- **CSS3** - Styling & animations
- **JavaScript (ES6+)** - Functionality
- **LocalStorage API** - Data persistence

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Feel free to:
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📧 Contact

For questions or suggestions, please open an issue on GitHub.

## 🎉 Acknowledgments

- Images from [Unsplash](https://unsplash.com)
- Icons and design inspiration from modern UI/UX patterns

---

**Made with ❤️ for flower lovers and web developers**
