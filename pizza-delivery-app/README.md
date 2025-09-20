# 🍕 CrustDash - Pizza Delivery App

A modern, responsive web application for fast food delivery with a focus on pizza orders. Built with vanilla HTML5, CSS3, and JavaScript.

![Pizza Delivery App](https://img.shields.io/badge/Status-Complete-brightgreen)
![Version](https://img.shields.io/badge/Version-1.0-blue)
![License](https://img.shields.io/badge/License-MIT-yellow)

## 🌟 Features

### 🏠 Homepage

- **Video Background**: Auto-playing background video for visual appeal
- **Professional Search Bar**: Glass morphism design with Icons8 search icons
- **Category Navigation**: Visual category cards for easy browsing (Pizza, Burger, Snack, Drinks)
- **Featured Items**: Showcase of popular pizza varieties

### 🍽️ Menu System

- **26 Menu Items** across 4 categories:
  - 🍕 **9 Pizza Varieties**: Margherita, Pepperoni, Hawaiian, BBQ Chicken, etc.
  - 🍔 **6 Burger Options**: Classic, Bacon Deluxe, BBQ Ranch, Chicken Crispy, etc.
  - 🍟 **6 Snack Items**: Wings, Fries, Mozzarella Sticks, Loaded Nachos, etc.
  - 🥤 **5 Drink Options**: Coca Cola, Fresh Orange Juice, Iced Coffee, etc.
- **Advanced Filtering**: Filter by category or search by name/description
- **Real Food Images**: High-quality images from Unsplash and Pexels

### 🛒 Shopping Cart

- **Item Customization**: Size selection (Small, Medium, Large) with dynamic pricing
- **Extra Toppings**: Add cheese, onions, mushrooms with individual pricing
- **Cart Management**: Add, remove, and modify items with real-time total calculations
- **Persistent State**: Cart contents maintained during navigation

### 💳 Checkout Process

- **Order Summary**: Itemized breakdown with subtotal and delivery fee calculation
- **Payment Options**: Cash on Delivery and PayPal integration ready
- **Customer Information**: Pre-filled delivery details
- **Order Confirmation**: Smooth transition to tracking page

### 📦 Delivery Tracking

- **Real-time Status**: Visual progress tracking with 4 stages
- **Route Visualization**: Mock delivery route with start and end points
- **Estimated Time**: Dynamic ETA updates
- **Order Simulation**: 10-second demo of order completion

## 🚀 Getting Started

### Prerequisites

- Modern web browser (Chrome, Firefox, Safari, Edge)
- Python 3.x (for local server)
- Internet connection (for external images)

### Installation

1. **Clone or Download** the project files
2. **Navigate** to the project directory:
   ```bash
   cd pizza-delivery-app
   ```
3. **Start a local server**:
   ```bash
   python -m http.server 8080
   ```
4. **Open your browser** and visit:
   ```
   http://localhost:8080
   ```

### File Structure

```
pizza-delivery-app/
│
├── index.html                 # Main HTML structure
├── styles.css                 # Complete styling and responsive design
├── script.js                  # JavaScript functionality and data
├── README.md                  # Project documentation
├── 3752507-hd_1920_1080_24fps.mp4  # Hero section video
├── icons8-search-bar-ios7-16.png    # Search icon
└── images/                    # Additional image assets
```

## 💻 Technology Stack

- **HTML5**: Semantic markup with accessibility features
- **CSS3**:
  - Flexbox and Grid layouts
  - Glass morphism effects
  - Smooth animations and transitions
  - Mobile-first responsive design
- **JavaScript ES6+**:
  - Modern syntax and features
  - Event-driven architecture
  - DOM manipulation
  - Local storage ready

## 📱 Responsive Design

- **Desktop**: Full-featured experience with hover effects
- **Tablet**: Optimized grid layouts and touch-friendly buttons
- **Mobile**: Stack layout with enlarged touch targets
- **Breakpoints**:
  - Large screens: 1200px+
  - Tablets: 768px - 1199px
  - Mobile: 320px - 767px

## 🎨 Design Features

### Visual Elements

- **Glass Morphism**: Modern translucent search bar with backdrop blur
- **Smooth Animations**: Hover effects, page transitions, and micro-interactions
- **Professional Typography**: Clean, readable fonts with proper hierarchy
- **Color Scheme**: Neutral palette with orange accent colors

### User Experience

- **Intuitive Navigation**: Clear page structure with breadcrumb-style progress
- **Visual Feedback**: Loading states, success notifications, and error handling
- **Accessibility**: Semantic HTML, alt attributes, and keyboard navigation support

## 🔧 Customization

### Adding New Menu Items

1. Open `script.js`
2. Add new items to the `menuItems` array:

```javascript
{
  id: 27,
  name: "Your Pizza Name",
  category: "pizza", // pizza, burger, snack, drinks
  price: 12.99,
  rating: 4.8,
  image: "your-image-url",
  description: "Delicious description"
}
```

### Modifying Categories

1. Update category cards in `index.html`
2. Add corresponding filter buttons in the menu section
3. Update category images and styling in `styles.css`

### Customizing Styling

- **Colors**: Modify CSS custom properties at the top of `styles.css`
- **Fonts**: Change font-family declarations
- **Layout**: Adjust grid and flexbox properties
- **Animations**: Modify transition and keyframe values

## 📊 Performance Optimizations

- **Image Optimization**: Responsive images with error fallbacks
- **Lazy Loading**: Intersection Observer for images (ready for implementation)
- **Minimal Dependencies**: No external frameworks, pure vanilla JavaScript
- **Efficient DOM Updates**: Batch operations and minimal reflows
- **Service Worker Ready**: Offline functionality structure in place

## 🌐 Browser Support

- ✅ Chrome 80+
- ✅ Firefox 75+
- ✅ Safari 13+
- ✅ Edge 80+
- ⚠️ Internet Explorer: Not supported

## 🔮 Future Enhancements

### Planned Features

- [ ] **User Authentication**: Login/signup system
- [ ] **Real Payment Integration**: PayPal SDK, Stripe integration
- [ ] **Order History**: User dashboard with past orders
- [ ] **Real-time Tracking**: WebSocket integration for live updates
- [ ] **Push Notifications**: Order status updates
- [ ] **Favorites System**: Save preferred items
- [ ] **Reviews & Ratings**: Customer feedback system
- [ ] **Multi-language Support**: Internationalization
- [ ] **Admin Panel**: Menu management interface
- [ ] **Loyalty Program**: Points and rewards system

### Technical Improvements

- [ ] **Progressive Web App**: Service worker for offline functionality
- [ ] **Database Integration**: Backend API for dynamic data
- [ ] **Real Geolocation**: Actual delivery tracking
- [ ] **Image CDN**: Optimized image delivery
- [ ] **Analytics**: User behavior tracking
- [ ] **A/B Testing**: Feature testing framework

## 🤝 Contributing

1. Fork the project
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Development Guidelines

- Follow semantic commit messages
- Maintain responsive design principles
- Test across multiple browsers
- Optimize for performance
- Include accessibility features

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Jabulile-tech**

- GitHub: [@Jabulile-tech](https://github.com/Jabulile-tech)
- Project: [My-favourite-hobby](https://github.com/Jabulile-tech/My-favourite-hobby)

## 🙏 Acknowledgments

- **Oasis Infobyte Internship**: Level 3 project completion
- **Unsplash & Pexels**: High-quality food photography
- **Icons8**: Professional search icons
- **Modern CSS**: Glass morphism and animation inspiration

## 📞 Support

For support, questions, or feature requests, please open an issue on the GitHub repository or contact the development team.

---

**Made with ❤️ for fast food lovers everywhere!**

_Deliver happiness, one pizza at a time._ 🍕✨
