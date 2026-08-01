// Books Data
const books = [
    {
        id: 1,
        title: "NCERT Mathematics Class 12",
        author: "R.D. Sharma",
        category: "school",
        price: 450,
        oldPrice: 750,
        discount: 40,
        rating: 4.5,
        reviews: 2340,
        icon: "📐"
    },
    {
        id: 2,
        title: "Objective Physics for JEE Main",
        author: "D.C. Pandey",
        category: "competitive",
        price: 599,
        oldPrice: 999,
        discount: 40,
        rating: 4.4,
        reviews: 1856,
        icon: "⚛️"
    },
    {
        id: 3,
        title: "Introduction to Algorithms (CLRS)",
        author: "Thomas H. Cormen",
        category: "programming",
        price: 899,
        oldPrice: 1499,
        discount: 40,
        rating: 4.7,
        reviews: 3210,
        icon: "💻"
    },
    {
        id: 4,
        title: "Indian Polity by Laxmikanth",
        author: "M. Laxmikanth",
        category: "competitive",
        price: 650,
        oldPrice: 999,
        discount: 35,
        rating: 4.6,
        reviews: 5678,
        icon: "🏛️"
    },
    {
        id: 5,
        title: "Python Crash Course",
        author: "Eric Matthes",
        category: "programming",
        price: 499,
        oldPrice: 899,
        discount: 44,
        rating: 4.5,
        reviews: 4521,
        icon: "🐍"
    },
    {
        id: 6,
        title: "NCERT Science Class 10",
        author: "NCERT",
        category: "school",
        price: 199,
        oldPrice: 350,
        discount: 43,
        rating: 4.3,
        reviews: 8920,
        icon: "🔬"
    },
    {
        id: 7,
        title: "Engineering Thermodynamics",
        author: "P.K. Nag",
        category: "academic",
        price: 549,
        oldPrice: 850,
        discount: 35,
        rating: 4.2,
        reviews: 1234,
        icon: "🔥"
    },
    {
        id: 8,
        title: "Data Structures using C",
        author: "Reema Thareja",
        category: "programming",
        price: 399,
        oldPrice: 699,
        discount: 43,
        rating: 4.4,
        reviews: 2156,
        icon: "📊"
    },
    {
        id: 9,
        title: "Organic Chemistry for JEE",
        author: "Morrison & Boyd",
        category: "competitive",
        price: 799,
        oldPrice: 1299,
        discount: 38,
        rating: 4.5,
        reviews: 1678,
        icon: "🧪"
    },
    {
        id: 10,
        title: "History of Modern India",
        author: "Bipan Chandra",
        category: "competitive",
        price: 349,
        oldPrice: 599,
        discount: 42,
        rating: 4.3,
        reviews: 3456,
        icon: "📜"
    },
    {
        id: 11,
        title: "NCERT English Hornbill",
        author: "NCERT",
        category: "school",
        price: 149,
        oldPrice: 250,
        discount: 40,
        rating: 4.1,
        reviews: 5678,
        icon: "📖"
    },
    {
        id: 12,
        title: "Web Development with React",
        author: "Alex Banks",
        category: "programming",
        price: 599,
        oldPrice: 999,
        discount: 40,
        rating: 4.6,
        reviews: 2345,
        icon: "⚛️"
    },
    {
        id: 13,
        title: "DBMS by Korth",
        author: "Raghu Ramakrishnan",
        category: "academic",
        price: 499,
        oldPrice: 799,
        discount: 37,
        rating: 4.3,
        reviews: 1890,
        icon: "🗄️"
    },
    {
        id: 14,
        title: "Quantitative Aptitude",
        author: "R.S. Aggarwal",
        category: "competitive",
        price: 449,
        oldPrice: 750,
        discount: 40,
        rating: 4.5,
        reviews: 6789,
        icon: "🔢"
    },
    {
        id: 15,
        title: "NCERT Geography Class 11",
        author: "NCERT",
        category: "school",
        price: 175,
        oldPrice: 300,
        discount: 42,
        rating: 4.2,
        reviews: 3210,
        icon: "🌍"
    },
    {
        id: 16,
        title: "Computer Networks",
        author: "Andrew Tanenbaum",
        category: "academic",
        price: 699,
        oldPrice: 1199,
        discount: 42,
        rating: 4.5,
        reviews: 2456,
        icon: "🌐"
    }
];

// Cart Array
let cart = [];

// Load books on page load
document.addEventListener('DOMContentLoaded', function() {
    displayBooks(books);
});

// Display books in the grid
function displayBooks(booksToDisplay) {
    const grid = document.getElementById('productsGrid');
    grid.innerHTML = '';
    
    booksToDisplay.forEach(book => {
        const bookCard = createBookCard(book);
        grid.appendChild(bookCard);
    });
}

// Create a book card element
function createBookCard(book) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.setAttribute('data-category', book.category);
    
    card.innerHTML = `
        <div class="product-image">${book.icon}</div>
        <h4>${book.title}</h4>
        <p class="product-author">by ${book.author}</p>
        <div class="product-rating">
            ${'★'.repeat(Math.floor(book.rating))}${'☆'.repeat(5 - Math.floor(book.rating))}
            <span>(${book.reviews.toLocaleString()})</span>
        </div>
        <p class="price">₹${book.price}</p>
        <p class="old-price">₹${book.oldPrice}</p>
        <span class="discount">${book.discount}% off</span>
        <button class="add-to-cart" onclick="addToCart(${book.id}, this)">
            Add to Cart
        </button>
    `;
    
    return card;
}

// Add to cart function
function addToCart(bookId, button) {
    const book = books.find(b => b.id === bookId);
    if (!book) return;
    
    // Check if book already in cart
    const existingItem = cart.find(item => item.id === bookId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...book,
            quantity: 1
        });
    }
    
    // Update button temporarily
    const originalText = button.textContent;
    button.textContent = '✓ Added!';
    button.classList.add('added');
    
    setTimeout(() => {
        button.textContent = originalText;
        button.classList.remove('added');
    }, 1500);
    
    // Update cart display
    updateCartDisplay();
    showToast(`${book.title} added to cart!`);
}

// Update cart display
function updateCartDisplay() {
    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cartCount').textContent = totalItems;
    
    // Update cart items
    const cartItemsContainer = document.getElementById('cartItems');
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
    } else {
        cartItemsContainer.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-image">${item.icon}</div>
                <div class="cart-item-details">
                    <p class="cart-item-title">${item.title}</p>
                    <p class="cart-item-price">₹${item.price}</p>
                    <div class="cart-item-qty">
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    </div>
                </div>
                <span class="remove-item" onclick="removeFromCart(${item.id})">Remove</span>
            </div>
        `).join('');
    }
    
    // Update total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    document.getElementById('cartTotal').textContent = `₹${total.toLocaleString()}`;
}

// Update quantity
function updateQuantity(bookId, change) {
    const item = cart.find(item => item.id === bookId);
    if (!item) return;
    
    item.quantity += change;
    
    if (item.quantity <= 0) {
        removeFromCart(bookId);
    } else {
        updateCartDisplay();
    }
}

// Remove from cart
function removeFromCart(bookId) {
    cart = cart.filter(item => item.id !== bookId);
    updateCartDisplay();
}

// Toggle cart sidebar
function toggleCart() {
    const sidebar = document.getElementById('cartSidebar');
    const overlay = document.getElementById('cartOverlay');
    
    sidebar.classList.toggle('open');
    overlay.classList.toggle('show');
}

// Show toast notification
function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.remove();
    }, 3000);
}

// Filter books by category
function filterBooks(category) {
    // Update active nav item
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    event.target.classList.add('active');
    
    // Filter and display books
    if (category === 'all') {
        displayBooks(books);
    } else {
        const filtered = books.filter(book => book.category === category);
        displayBooks(filtered);
    }
}

// Search books
function searchBooks() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    
    if (!searchTerm) {
        displayBooks(books);
        return;
    }
    
    const filtered = books.filter(book => 
        book.title.toLowerCase().includes(searchTerm) ||
        book.author.toLowerCase().includes(searchTerm) ||
        book.category.toLowerCase().includes(searchTerm)
    );
    
    displayBooks(filtered);
}

// Add search on Enter key
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                searchBooks();
            }
        });
    }
});

// Checkout function
function checkout() {
    if (cart.length === 0) {
        showToast('Your cart is empty!');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    alert(`Order Summary:\n\nItems: ${itemCount}\nTotal: ₹${total.toLocaleString()}\n\nThank you for shopping with ShopEasy Books!`);
    
    // Clear cart
    cart = [];
    updateCartDisplay();
    toggleCart();
}
