// Menu Data
const menuItems = [
  {
    id: 1,
    name: "Margherita Pizza",
    category: "pizza",
    price: 8.5,
    rating: 4.5,
    image:
      "https://images.pexels.com/photos/18431672/pexels-photo-18431672.jpeg?w=300&h=200&fit=crop&crop=center",
    description: "Classic tomato sauce, mozzarella cheese, and fresh basil",
  },
  {
    id: 2,
    name: "Beef Pizza",
    category: "pizza",
    price: 9.5,
    rating: 4.7,
    image:
      "https://images.pexels.com/photos/3731423/pexels-photo-3731423.jpeg?w=300&h=200&fit=crop&crop=center",
    description: "Savory beef, onions, peppers, and cheese",
  },
  {
    id: 7,
    name: "Pepperoni Pizza",
    category: "pizza",
    price: 10.0,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=300&h=200&fit=crop&crop=center",
    description: "Classic pepperoni with melted mozzarella and tomato sauce",
  },
  {
    id: 8,
    name: "Hawaiian Pizza",
    category: "pizza",
    price: 11.5,
    rating: 4.4,
    image:
      "https://images.pexels.com/photos/5175607/pexels-photo-5175607.jpeg?w=300&h=200&fit=crop&crop=center",
    description: "Ham, pineapple, and cheese with a sweet and savory taste",
  },
  {
    id: 9,
    name: "Veggie Supreme Pizza",
    category: "pizza",
    price: 10.5,
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=300&h=200&fit=crop&crop=center",
    description: "Bell peppers, mushrooms, onions, olives, and tomatoes",
  },
  {
    id: 10,
    name: "Meat Lovers Pizza",
    category: "pizza",
    price: 12.5,
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=300&h=200&fit=crop&crop=center",
    description: "Pepperoni, sausage, bacon, ham, and ground beef",
  },
  {
    id: 11,
    name: "BBQ Chicken Pizza",
    category: "pizza",
    price: 11.0,
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=300&h=200&fit=crop&crop=center",
    description: "Grilled chicken, BBQ sauce, red onions, and cilantro",
  },
  {
    id: 12,
    name: "Mediterranean Pizza",
    category: "pizza",
    price: 10.8,
    rating: 4.5,
    image:
      "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=300&h=200&fit=crop&crop=center",
    description: "Feta cheese, olives, sun-dried tomatoes, and spinach",
  },
  {
    id: 13,
    name: "Buffalo Chicken Pizza",
    category: "pizza",
    price: 11.2,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1520201163981-8cc95007dd2a?w=300&h=200&fit=crop&crop=center",
    description: "Spicy buffalo chicken, ranch sauce, and celery",
  },
  {
    id: 3,
    name: "Classic Burger",
    category: "burger",
    price: 7.5,
    rating: 4.3,
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&h=200&fit=crop&crop=center",
    description: "Beef patty, lettuce, tomato, onion, and special sauce",
  },
  {
    id: 4,
    name: "Cheese Burger",
    category: "burger",
    price: 8.0,
    rating: 4.4,
    image:
      "https://images.pexels.com/photos/29250659/pexels-photo-29250659.jpeg?w=300&h=200&fit=crop&crop=center",
    description: "Beef patty with melted cheese and fresh vegetables",
  },
  {
    id: 14,
    name: "Bacon Deluxe Burger",
    category: "burger",
    price: 9.5,
    rating: 4.7,
    image:
      "https://images.pexels.com/photos/10922925/pexels-photo-10922925.jpeg?w=300&h=200&fit=crop&crop=center",
    description: "Beef patty, crispy bacon, cheese, lettuce, and tomato",
  },
  {
    id: 15,
    name: "BBQ Ranch Burger",
    category: "burger",
    price: 9.0,
    rating: 4.6,
    image:
      "https://images.pexels.com/photos/3764353/pexels-photo-3764353.jpeg?w=300&h=200&fit=crop&crop=center",
    description: "Beef patty with BBQ sauce, ranch, onion rings, and cheese",
  },
  {
    id: 16,
    name: "Chicken Crispy Burger",
    category: "burger",
    price: 8.5,
    rating: 4.5,
    image:
      "https://images.pexels.com/photos/9207057/pexels-photo-9207057.jpeg?w=300&h=200&fit=crop&crop=center",
    description: "Crispy fried chicken breast, lettuce, mayo, and pickles",
  },
  {
    id: 17,
    name: "Mushroom Swiss Burger",
    category: "burger",
    price: 9.2,
    rating: 4.8,
    image:
      "https://images.pexels.com/photos/5474625/pexels-photo-5474625.jpeg?w=300&h=200&fit=crop&crop=center",
    description:
      "Beef patty, sautéed mushrooms, swiss cheese, and garlic aioli",
  },
  {
    id: 5,
    name: "French Fries",
    category: "snack",
    price: 3.5,
    rating: 4.2,
    image:
      "https://images.unsplash.com/photo-1576107232684-1279f390859f?w=300&h=200&fit=crop&crop=center",
    description: "Crispy golden fries with a pinch of salt",
  },
  {
    id: 6,
    name: "Chicken Wings",
    category: "snack",
    price: 6.5,
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=300&h=200&fit=crop&crop=center",
    description: "Spicy chicken wings with ranch dipping sauce",
  },
  {
    id: 18,
    name: "Mozzarella Sticks",
    category: "snack",
    price: 5.5,
    rating: 4.4,
    image:
      "https://images.pexels.com/photos/29450675/pexels-photo-29450675.jpeg?w=300&h=200&fit=crop&crop=center",
    description: "Golden fried mozzarella sticks with marinara sauce",
  },
  {
    id: 19,
    name: "Onion Rings",
    category: "snack",
    price: 4.5,
    rating: 4.3,
    image:
      "https://images.unsplash.com/photo-1639024471283-03518883512d?w=300&h=200&fit=crop&crop=center",
    description: "Crispy beer-battered onion rings with spicy mayo",
  },
  {
    id: 20,
    name: "Loaded Nachos",
    category: "snack",
    price: 7.5,
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=300&h=200&fit=crop&crop=center",
    description: "Tortilla chips with cheese, jalapeños, sour cream, and salsa",
  },
  {
    id: 21,
    name: "Buffalo Cauliflower",
    category: "snack",
    price: 6.0,
    rating: 4.2,
    image:
      "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=300&h=200&fit=crop&crop=center",
    description: "Crispy buffalo cauliflower bites with blue cheese dip",
  },
  {
    id: 22,
    name: "Coca Cola",
    category: "drinks",
    price: 2.5,
    rating: 4.5,
    image:
      "https://images.pexels.com/photos/3819969/pexels-photo-3819969.jpeg?w=300&h=200&fit=crop&crop=center",
    description: "Classic Coca Cola - refreshing and ice-cold",
  },
  {
    id: 23,
    name: "Fresh Orange Juice",
    category: "drinks",
    price: 3.5,
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=300&h=200&fit=crop&crop=center",
    description: "Freshly squeezed orange juice - vitamin C packed",
  },
  {
    id: 24,
    name: "Iced Coffee",
    category: "drinks",
    price: 4.0,
    rating: 4.4,
    image:
      "https://images.pexels.com/photos/8605853/pexels-photo-8605853.jpeg?w=300&h=200&fit=crop&crop=center",
    description: "Cold brew coffee with ice - perfect energy boost",
  },
  {
    id: 25,
    name: "Lemonade",
    category: "drinks",
    price: 3.0,
    rating: 4.3,
    image:
      "https://images.pexels.com/photos/2109099/pexels-photo-2109099.jpeg?w=300&h=200&fit=crop&crop=center",
    description: "Fresh homemade lemonade - sweet and tangy",
  },
  {
    id: 26,
    name: "Milkshake Vanilla",
    category: "drinks",
    price: 4.5,
    rating: 4.7,
    image:
      "https://images.pexels.com/photos/28525200/pexels-photo-28525200.jpeg?w=300&h=200&fit=crop&crop=center",
    description: "Creamy vanilla milkshake topped with whipped cream",
  },
];

// Cart Management
let cart = [];
let currentCustomization = null;

// DOM Elements
const navLinks = document.querySelectorAll(".nav-link");
const pages = document.querySelectorAll(".page");
const cartCount = document.getElementById("cart-count");
const featuredItems = document.getElementById("featured-items");
const menuItemsContainer = document.getElementById("menu-items");
const cartItemsContainer = document.getElementById("cart-items");
const subtotalElement = document.getElementById("subtotal");
const totalElement = document.getElementById("total");
const placeOrderBtn = document.getElementById("place-order-btn");
const customizationModal = document.getElementById("customization-modal");
const modalTitle = document.getElementById("modal-title");
const modalPrice = document.getElementById("modal-price");
const addToCartBtn = document.getElementById("add-to-cart-btn");
const searchInput = document.getElementById("search-input");
const searchBtn = document.getElementById("search-btn");

// Initialize App
document.addEventListener("DOMContentLoaded", function () {
  console.log("DOM loaded, initializing app...");
  console.log("Menu items count:", menuItems.length);
  console.log("Menu container found:", !!menuItemsContainer);

  setupNavigation();
  setupCategoryFilters();
  setupMenuFilters();
  setupSearch();
  setupModal();
  renderFeaturedItems();
  renderMenuItems();
  updateCartDisplay();

  console.log("App initialization complete");
});

// Navigation Setup
function setupNavigation() {
  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const targetPage = this.getAttribute("href").substring(1);
      showPage(targetPage);

      // Update active nav link
      navLinks.forEach((l) => l.classList.remove("active"));
      this.classList.add("active");
    });
  });
}

// Show Page
function showPage(pageName) {
  console.log("Showing page:", pageName);

  pages.forEach((page) => {
    page.classList.remove("active");
  });

  const targetPage = document.getElementById(pageName);
  if (targetPage) {
    targetPage.classList.add("active");
    console.log("Page activated:", pageName);

    // If navigating to menu page, make sure menu items are rendered
    if (pageName === "menu") {
      console.log("Menu page activated, rendering menu items...");
      renderMenuItems();
    }
  } else {
    console.error("Page not found:", pageName);
  }
}

// Category Filters Setup
function setupCategoryFilters() {
  console.log("Setting up category filters...");
  const categoryCards = document.querySelectorAll(".category-card");
  console.log("Found category cards:", categoryCards.length);

  categoryCards.forEach((card) => {
    card.addEventListener("click", function () {
      const category = this.getAttribute("data-category");
      console.log("Category clicked:", category);

      // Update active category
      categoryCards.forEach((c) => c.classList.remove("active"));
      this.classList.add("active");

      // Show menu page with filtered items
      console.log("Navigating to menu page with category:", category);
      showPage("menu");
      filterMenuItems(category);

      // Update nav
      navLinks.forEach((l) => l.classList.remove("active"));
      const menuNavLink = document.querySelector('[href="#menu"]');
      if (menuNavLink) {
        menuNavLink.classList.add("active");
      }
    });
  });
}

// Menu Filters Setup
function setupMenuFilters() {
  const filterButtons = document.querySelectorAll(".filter-btn");
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", function () {
      const filter = this.getAttribute("data-filter");

      // Update active filter
      filterButtons.forEach((b) => b.classList.remove("active"));
      this.classList.add("active");

      // Filter items
      filterMenuItems(filter);
    });
  });
}

// Search Setup
function setupSearch() {
  searchBtn.addEventListener("click", performSearch);
  searchInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
      performSearch();
    }
  });
}

// Perform Search
function performSearch() {
  const searchTerm = searchInput.value.toLowerCase().trim();
  if (searchTerm) {
    const filteredItems = menuItems.filter(
      (item) =>
        item.name.toLowerCase().includes(searchTerm) ||
        item.description.toLowerCase().includes(searchTerm)
    );
    renderMenuItems(filteredItems);
    showPage("menu");

    // Update nav
    navLinks.forEach((l) => l.classList.remove("active"));
    document.querySelector('[href="#menu"]').classList.add("active");
  }
}

// Filter Menu Items
function filterMenuItems(category) {
  console.log("Filtering menu items by category:", category);

  const filterButtons = document.querySelectorAll(".filter-btn");
  filterButtons.forEach((btn) => {
    btn.classList.remove("active");
    if (btn.getAttribute("data-filter") === category) {
      btn.classList.add("active");
    } else if (category === "all") {
      if (btn.getAttribute("data-filter") === "all") {
        btn.classList.add("active");
      }
    }
  });

  if (category === "all") {
    console.log("Showing all items:", menuItems.length);
    renderMenuItems();
  } else {
    const filteredItems = menuItems.filter(
      (item) => item.category === category
    );
    console.log(
      `Filtered ${filteredItems.length} items for category: ${category}`
    );
    renderMenuItems(filteredItems);
  }
}

// Render Featured Items
function renderFeaturedItems() {
  const pizzaItems = menuItems.filter((item) => item.category === "pizza");
  featuredItems.innerHTML = pizzaItems
    .map((item) => createItemCard(item))
    .join("");
}

// Render Menu Items
function renderMenuItems(items = menuItems) {
  console.log("Rendering menu items:", items.length);
  console.log("Menu container element:", menuItemsContainer);

  if (!menuItemsContainer) {
    console.error("Menu items container not found!");
    return;
  }

  const html = items.map((item) => createItemCard(item)).join("");
  menuItemsContainer.innerHTML = html;
  console.log("Menu items rendered successfully");
}

// Create Item Card
function createItemCard(item) {
  return `
        <div class="item-card" data-category="${item.category}">
            <div class="item-image">
              <img src="${item.image}" alt="${
    item.name
  }" class="food-image" onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDMwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjZjhmOWZhIi8+Cjx0ZXh0IHg9IjE1MCIgeT0iMTAwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjNjY2IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTQiPkltYWdlIG5vdCBhdmFpbGFibGU8L3RleHQ+Cjwvc3ZnPg=='">
            </div>
            <div class="item-details">
                <h3 class="item-title">${item.name}</h3>
                <div class="item-rating">
                    <span class="stars">${"★".repeat(
                      Math.floor(item.rating)
                    )}${"☆".repeat(5 - Math.floor(item.rating))}</span>
                    <span>${item.rating}</span>
                </div>
                <p>${item.description}</p>
                <div class="item-price">$${item.price.toFixed(2)}</div>
                <div class="item-actions">
                    <button class="customize-btn" onclick="openCustomization(${
                      item.id
                    })">Customize</button>
                    <button class="quick-add-btn" onclick="quickAddToCart(${
                      item.id
                    })">Add to Cart</button>
                </div>
            </div>
        </div>
    `;
}

// Modal Setup
function setupModal() {
  const closeBtn = document.querySelector(".close");
  closeBtn.addEventListener("click", closeModal);

  // Close modal when clicking outside
  window.addEventListener("click", function (e) {
    if (e.target === customizationModal) {
      closeModal();
    }
  });

  // Size and topping change handlers
  document.addEventListener("change", function (e) {
    if (e.target.name === "size" || e.target.name === "toppings") {
      updateModalPrice();
    }
  });

  // Add to cart from modal
  addToCartBtn.addEventListener("click", addCustomizedToCart);
}

// Open Customization Modal
function openCustomization(itemId) {
  const item = menuItems.find((i) => i.id === itemId);
  if (item) {
    currentCustomization = { ...item };
    modalTitle.textContent = `Customize Your ${item.name}`;

    // Reset form
    document.querySelector('input[name="size"][value="medium"]').checked = true;
    document
      .querySelectorAll('input[name="toppings"]')
      .forEach((cb) => (cb.checked = false));

    updateModalPrice();
    customizationModal.style.display = "block";
  }
}

// Close Modal
function closeModal() {
  customizationModal.style.display = "none";
  currentCustomization = null;
}

// Update Modal Price
function updateModalPrice() {
  if (!currentCustomization) return;

  let totalPrice = currentCustomization.price;

  // Add size price
  const selectedSize = document.querySelector('input[name="size"]:checked');
  if (selectedSize) {
    totalPrice += parseFloat(selectedSize.getAttribute("data-price"));
  }

  // Add topping prices
  const selectedToppings = document.querySelectorAll(
    'input[name="toppings"]:checked'
  );
  selectedToppings.forEach((topping) => {
    totalPrice += parseFloat(topping.getAttribute("data-price"));
  });

  modalPrice.textContent = totalPrice.toFixed(2);
}

// Add Customized Item to Cart
function addCustomizedToCart() {
  if (!currentCustomization) return;

  const selectedSize = document.querySelector('input[name="size"]:checked');
  const selectedToppings = Array.from(
    document.querySelectorAll('input[name="toppings"]:checked')
  ).map((cb) => cb.value);

  const customizedItem = {
    ...currentCustomization,
    customId: Date.now(),
    size: selectedSize ? selectedSize.value : "medium",
    toppings: selectedToppings,
    finalPrice: parseFloat(modalPrice.textContent),
  };

  cart.push(customizedItem);
  updateCartDisplay();
  closeModal();

  // Show success message
  showNotification(`${customizedItem.name} added to cart!`);
}

// Quick Add to Cart
function quickAddToCart(itemId) {
  const item = menuItems.find((i) => i.id === itemId);
  if (item) {
    const cartItem = {
      ...item,
      customId: Date.now(),
      size: "medium",
      toppings: [],
      finalPrice: item.price + 2, // Medium size adds $2
    };

    cart.push(cartItem);
    updateCartDisplay();

    // Show success message
    showNotification(`${item.name} added to cart!`);
  }
}

// Update Cart Display
function updateCartDisplay() {
  // Update cart count
  cartCount.textContent = cart.length;

  // Update cart items
  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <h3>Your cart is empty</h3>
                <p>Add some delicious items to get started!</p>
            </div>
        `;
    placeOrderBtn.disabled = true;
  } else {
    cartItemsContainer.innerHTML = cart
      .map((item) => createCartItem(item))
      .join("");
    placeOrderBtn.disabled = false;
  }

  // Update totals
  updateTotals();
}

// Create Cart Item
function createCartItem(item) {
  const toppingsText =
    item.toppings.length > 0
      ? `Toppings: ${item.toppings.join(", ")}`
      : "No extra toppings";

  return `
        <div class="cart-item">
            <div class="cart-item-details">
                <h4>${item.name}</h4>
                <p>Size: ${
                  item.size.charAt(0).toUpperCase() + item.size.slice(1)
                }</p>
                <p>${toppingsText}</p>
            </div>
            <div class="cart-item-price">$${item.finalPrice.toFixed(2)}</div>
            <button class="remove-btn" onclick="removeFromCart(${
              item.customId
            })">Remove</button>
        </div>
    `;
}

// Remove from Cart
function removeFromCart(customId) {
  cart = cart.filter((item) => item.customId !== customId);
  updateCartDisplay();
}

// Update Totals
function updateTotals() {
  const subtotal = cart.reduce((sum, item) => sum + item.finalPrice, 0);
  const deliveryFee = cart.length > 0 ? 2.0 : 0;
  const total = subtotal + deliveryFee;

  subtotalElement.textContent = `$${subtotal.toFixed(2)}`;
  totalElement.textContent = `$${total.toFixed(2)}`;
}

// Place Order
placeOrderBtn.addEventListener("click", function () {
  if (cart.length === 0) return;

  const paymentMethod = document.querySelector(
    'input[name="payment"]:checked'
  ).value;

  // Show confirmation
  if (confirm(`Place order for ${totalElement.textContent}?`)) {
    // Clear cart
    cart = [];
    updateCartDisplay();

    // Show tracking page
    showPage("tracking");
    navLinks.forEach((l) => l.classList.remove("active"));

    // Show success message
    showNotification(
      "Order placed successfully! Tracking your delivery...",
      "success"
    );

    // Simulate order progression
    simulateOrderProgress();
  }
});

// Simulate Order Progress
function simulateOrderProgress() {
  const steps = document.querySelectorAll(".step");
  let currentStep = 2; // Already showing "Out for Delivery"

  setTimeout(() => {
    if (steps[currentStep + 1]) {
      steps[currentStep].classList.remove("active");
      steps[currentStep].classList.add("completed");
      steps[currentStep + 1].classList.add("active");

      // Update status
      const statusElement = document.querySelector(".status");
      statusElement.textContent = "📦 Delivered";
      statusElement.style.color = "#28a745";

      const etaElement = document.querySelector(".eta");
      etaElement.textContent = "Order completed!";

      showNotification(
        "Your order has been delivered! Enjoy your meal!",
        "success"
      );
    }
  }, 10000); // 10 seconds simulation
}

// Show Notification
function showNotification(message, type = "info") {
  const notification = document.createElement("div");
  notification.className = `notification ${type}`;
  notification.textContent = message;
  notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === "success" ? "#28a745" : "#333"};
        color: white;
        padding: 1rem 2rem;
        border-radius: 8px;
        z-index: 1001;
        animation: slideIn 0.3s ease;
    `;

  document.body.appendChild(notification);

  setTimeout(() => {
    notification.style.animation = "slideOut 0.3s ease";
    setTimeout(() => {
      document.body.removeChild(notification);
    }, 300);
  }, 3000);
}

// Add notification animations to CSS dynamically
const style = document.createElement("style");
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);

// Search functionality for mobile
document.addEventListener("touchstart", function () {
  // Enable touch interactions
});

// Handle window resize for responsiveness
window.addEventListener("resize", function () {
  // Adjust layout if needed
  if (window.innerWidth <= 768) {
    // Mobile adjustments
    const modal = document.querySelector(".modal-content");
    if (modal && customizationModal.style.display === "block") {
      modal.style.width = "95%";
      modal.style.margin = "10% auto";
    }
  }
});

// Initialize PayPal Integration (Mock)
function initializePayPal() {
  // This would be where you'd initialize actual PayPal SDK
  console.log("PayPal integration would be initialized here");
}

// Service Worker for offline functionality (basic)
if ("serviceWorker" in navigator) {
  window.addEventListener("load", function () {
    navigator.serviceWorker
      .register("/sw.js")
      .then(function (registration) {
        console.log("ServiceWorker registration successful");
      })
      .catch(function (err) {
        console.log("ServiceWorker registration failed");
      });
  });
}

// Performance optimization - lazy loading for images
function lazyLoadImages() {
  const images = document.querySelectorAll(".item-image[data-src]");
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.classList.remove("lazy");
        imageObserver.unobserve(img);
      }
    });
  });

  images.forEach((img) => imageObserver.observe(img));
}

// Initialize lazy loading when DOM is ready
document.addEventListener("DOMContentLoaded", lazyLoadImages);
