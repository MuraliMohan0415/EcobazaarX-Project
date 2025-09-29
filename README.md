# EcoBazaarX - Carbon Footprint Aware Shopping Platform

![EcoBazaarX Logo](public/EcobazaarX%20Icon.ico)

## 🌱 About EcoBazaarX

EcoBazaarX is a revolutionary e-commerce platform that connects eco-conscious consumers with environmentally responsible sellers. Our platform calculates and displays carbon footprints for products, helping users make informed, sustainable shopping decisions while earning eco-points for environmentally friendly purchases.

## ✨ Key Features

### 🛒 **Smart Shopping Experience**
- **Carbon Footprint Tracking**: Every product displays its carbon score based on weight, shipping distance, and eco-friendliness
- **Eco-Friendly Product Filtering**: Find products that align with your environmental values
- **Carbon Score Analytics**: Track your environmental impact over time

### 🌳 **Environmental Impact**
- **Tree Planting Program**: Users can submit tree planting activities with photo verification
- **Eco Points System**: Earn points for sustainable purchases and environmental activities
- **Carbon Analytics Dashboard**: Visualize your carbon footprint reduction

### 👥 **Multi-Role Platform**
- **Customer Portal**: Browse products, track carbon impact, manage eco-points
- **Seller Dashboard**: Manage products, track sales, view carbon analytics
- **Admin Panel**: Platform management, user analytics, carbon impact reports

### 🔐 **Security & Authentication**
- JWT-based authentication
- Role-based access control (Admin, Seller, Customer)
- Secure user profiles and data management

## 🏗️ Architecture

### Backend (Spring Boot)
- **Framework**: Spring Boot 3.4.9 with Java 21
- **Database**: MySQL with JPA/Hibernate
- **Security**: Spring Security with JWT
- **API**: RESTful APIs with comprehensive endpoints

### Frontend (React)
- **Framework**: React 19.1.0 with Vite
- **Styling**: Tailwind CSS with modern UI components
- **Charts**: Chart.js and Recharts for analytics
- **Forms**: React Hook Form with Yup validation
- **Animations**: Framer Motion for smooth interactions

## 🚀 Getting Started

### Prerequisites
- Java 21+
- Node.js 18+
- MySQL 8.0+
- Maven 3.6+

### Backend Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/MuraliMohan0415/EcobazaarX-Project.git
   cd EcobazaarX-Project/ecobazaarbackend
   ```

2. **Configure Database**
   - Create MySQL database: `ecobazaarx_db`
   - Update `application.properties` with your database credentials:
   ```properties
   spring.datasource.url=jdbc:mysql://localhost:3306/ecobazaarx_db?useSSL=false&serverTimezone=UTC
   spring.datasource.username=your_username
   spring.datasource.password=your_password
   ```

3. **Run the application**
   ```bash
   mvn spring-boot:run
   ```
   Backend will be available at `http://localhost:8080`

### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd ../ecobazaarxfrontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```
   Frontend will be available at `http://localhost:5173`

## 📁 Project Structure

```
EcobazaarX-Project/
├── ecobazaarbackend/          # Spring Boot Backend
│   ├── src/main/java/com/ecobazaar/backend/
│   │   ├── config/           # Security and Web configuration
│   │   ├── controller/       # REST API controllers
│   │   ├── dto/             # Data Transfer Objects
│   │   ├── entity/          # JPA entities
│   │   ├── repository/      # Data access layer
│   │   ├── security/        # JWT authentication
│   │   └── service/         # Business logic
│   └── src/main/resources/
│       └── application.properties
├── ecobazaarxfrontend/        # React Frontend
│   ├── src/
│   │   ├── components/      # Reusable components
│   │   ├── pages/           # Page components
│   │   ├── services/        # API services
│   │   └── styles/          # CSS and styling
│   └── public/              # Static assets
└── README.md
```

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout

### Products
- `GET /api/products` - Get all products
- `GET /api/products/{id}` - Get product by ID
- `POST /api/products` - Create product (Seller)
- `PUT /api/products/{id}` - Update product (Seller)

### Orders
- `GET /api/orders` - Get user orders
- `POST /api/orders` - Create new order
- `PUT /api/orders/{id}/status` - Update order status

### Eco Features
- `GET /api/eco-points` - Get user eco points
- `POST /api/tree-planting` - Submit tree planting activity
- `GET /api/carbon-analytics` - Get carbon footprint analytics

## 🌟 Key Features Implementation

### Carbon Score Calculation
Products are assigned carbon scores based on:
- Product weight and shipping distance
- Eco-friendly certifications
- Sustainable packaging materials

### Eco Points System
Users earn points for:
- Purchasing eco-friendly products
- Submitting tree planting activities
- Maintaining low carbon footprint

### Tree Planting Verification
- Photo submission with GPS coordinates
- Admin verification system
- Points awarded upon verification

## 🛠️ Technologies Used

### Backend
- **Spring Boot 3.4.9** - Main framework
- **Spring Security** - Authentication and authorization
- **Spring Data JPA** - Database operations
- **MySQL** - Database
- **JWT** - Token-based authentication
- **Lombok** - Code generation
- **Maven** - Dependency management

### Frontend
- **React 19.1.0** - UI framework
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling framework
- **React Router** - Navigation
- **Axios** - HTTP client
- **Chart.js** - Data visualization
- **Framer Motion** - Animations
- **React Hook Form** - Form management

## 📊 Database Schema

### Core Entities
- **Users** - User accounts with roles (Admin, Seller, Customer)
- **Products** - Product catalog with carbon scores
- **Orders** - Order management and tracking
- **Categories** - Product categorization
- **Profiles** - Extended user information
- **Notifications** - User notifications system

### Eco Features
- **Tree Planting** - Environmental activity tracking
- **Eco Points** - Reward system
- **Carbon Analytics** - Environmental impact tracking

## 🔒 Security Features

- JWT-based authentication
- Password encryption
- Role-based access control
- CORS configuration
- Input validation and sanitization

## 🚀 Deployment

### Backend Deployment
1. Build the application: `mvn clean package`
2. Deploy the JAR file to your server
3. Configure production database
4. Set environment variables for JWT secret

### Frontend Deployment
1. Build the application: `npm run build`
2. Deploy the `dist` folder to your web server
3. Configure API endpoints for production

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit your changes: `git commit -m 'Add some feature'`
4. Push to the branch: `git push origin feature-name`
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Murali Mohan**
- GitHub: [@MuraliMohan0415](https://github.com/MuraliMohan0415)

## 🙏 Acknowledgments

- Spring Boot community for excellent documentation
- React team for the amazing framework
- Tailwind CSS for beautiful styling utilities
- All contributors and testers

---

**EcoBazaarX** - Making sustainable shopping accessible and rewarding! 🌱🛒
