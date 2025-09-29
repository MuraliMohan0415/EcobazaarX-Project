import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Star,
  ShoppingCart,
  Heart,
  ArrowRight,
  Leaf,
  Zap,
  TrendingUp,
  Award
} from 'lucide-react';
import { motion } from 'framer-motion';
import { productsAPI, categoriesAPI, authAPI } from '../services/api';
import ProductCard from '../components/common/ProductCard';
import CarbonScore from '../components/common/CarbonScore';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const isAuthenticated = authAPI.isAuthenticated();

  // Load data from API
  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        setError('');
        
        // Load products and categories in parallel
        const [productsResponse, categoriesResponse] = await Promise.all([
          productsAPI.getAllProducts(),
          categoriesAPI.getAllCategories()
        ]);
        
        // Transform product data to match expected format
        const transformedProducts = productsResponse.data.map(product => ({
          id: product.id,
          name: product.name,
          description: product.description,
          price: product.price,
          originalPrice: product.price * 1.2, // Calculate original price for discount display
          rating: 4.5, // Default rating - will be calculated from reviews later
          reviews: Math.floor(Math.random() * 200) + 50, // Random review count
          image: product.imageUrl,
          ecoScore: product.isEcoFriendly ? 95 : 70,
          category: product.category?.name || 'General',
          carbonScore: product.carbonScore,
          isEcoFriendly: product.isEcoFriendly,
          stockQuantity: product.stockQuantity,
          sellerId: product.seller?.id
        }));
        
        // Transform category data
        const transformedCategories = categoriesResponse.data.map(category => ({
          id: category.id,
          name: category.name,
          icon: getCategoryIcon(category.name),
          count: transformedProducts.filter(p => p.category === category.name).length
        }));
        
        setProducts(transformedProducts);
        setCategories(transformedCategories);
      } catch (err) {
        console.error('Error loading data:', err);
        setError('Failed to load products and categories. Please try again later.');
        
        // Fallback to mock data if API fails
        setProducts([
          {
            id: 1,
            name: "Organic Cotton T-Shirt",
            price: 29.99,
            originalPrice: 39.99,
            rating: 4.5,
            reviews: 128,
            image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=300&fit=crop",
            ecoScore: 95,
            category: "Fashion"
          },
          {
            id: 2,
            name: "Bamboo Water Bottle",
            price: 24.99,
            originalPrice: 34.99,
            rating: 4.8,
            reviews: 89,
            image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=300&h=300&fit=crop",
            ecoScore: 98,
            category: "Home"
          },
          {
            id: 3,
            name: "Solar Power Bank",
            price: 49.99,
            originalPrice: 69.99,
            rating: 4.3,
            reviews: 156,
            image: "https://images.unsplash.com/photo-1609592806598-ef155b6f4b0c?w=300&h=300&fit=crop",
            ecoScore: 92,
            category: "Electronics"
          },
          {
            id: 4,
            name: "Recycled Paper Notebook",
            price: 12.99,
            originalPrice: 16.99,
            rating: 4.6,
            reviews: 203,
            image: "https://images.unsplash.com/photo-1531346680769-a1d79b57de5c?w=300&h=300&fit=crop",
            ecoScore: 97,
            category: "Office"
          },
          {
            id: 5,
            name: "Hemp Backpack",
            price: 39.99,
            originalPrice: 49.99,
            rating: 4.7,
            reviews: 94,
            image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&h=300&fit=crop",
            ecoScore: 96,
            category: "Fashion"
          },
          {
            id: 6,
            name: "LED Grow Light",
            price: 34.99,
            originalPrice: 44.99,
            rating: 4.4,
            reviews: 67,
            image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=300&h=300&fit=crop",
            ecoScore: 88,
            category: "Home"
          }
        ]);

        setCategories([
          { id: 1, name: "Fashion", icon: "👕", count: 156 },
          { id: 2, name: "Home & Garden", icon: "🏡", count: 89 },
          { id: 3, name: "Electronics", icon: "📱", count: 234 },
          { id: 4, name: "Beauty", icon: "💄", count: 67 },
          { id: 5, name: "Sports", icon: "⚽", count: 45 },
          { id: 6, name: "Books", icon: "📚", count: 123 }
        ]);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  // Helper function to get category icons
  const getCategoryIcon = (categoryName) => {
    const iconMap = {
      'Electronics': '📱',
      'Clothing': '👕',
      'Home & Garden': '🏠',
      'Food & Beverages': '🍽️',
      'Personal Care': '🧴',
      'Accessories': '👜',
      'Sports & Fitness': '⚽',
      'Beauty': '💄',
      'Books': '📚',
      'Eco-Friendly': '🌱'
    };
    return iconMap[categoryName] || '🛍️';
  };

  // Authentication handlers
  const handleShopNow = () => {
    if (!isAuthenticated) {
      navigate('/auth', { state: { returnPath: '/products' } });
    } else {
      navigate('/products');
    }
  };

  const handleCategoryClick = (categoryId) => {
    if (!isAuthenticated) {
      navigate('/auth', { state: { returnPath: `/products?category=${categoryId}` } });
    } else {
      navigate(`/products?category=${categoryId}`);
    }
  };

  const handleProductClick = (productId) => {
    if (!isAuthenticated) {
      navigate('/auth', { state: { returnPath: `/product/${productId}` } });
    } else {
      navigate(`/product/${productId}`);
    }
  };

  const handleSellerRegister = () => {
    navigate('/auth', { state: { accountType: 'SELLER', isRegister: true } });
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        size={14}
        className={i < Math.floor(rating) ? "star-filled" : "star-empty"}
        fill={i < Math.floor(rating) ? "currentColor" : "none"}
      />
    ));
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="loading-spinner"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section with Background Image */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('/EcobazaarXBackground image.png')`
          }}
        >
          {/* Overlay for better text readability */}
          <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        </div>
        
        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center lg:text-left"
            >
              <motion.h1 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-5xl md:text-6xl lg:text-7xl font-bold mb-8 text-white leading-tight"
              >
                Shop Sustainably, <br />
                <span className="text-green-400">Live Responsibly</span>
              </motion.h1>
              
              <motion.p 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-xl md:text-2xl mb-10 text-gray-100 max-w-2xl"
              >
                Discover eco-friendly products that help reduce your carbon footprint while maintaining quality and style.
              </motion.p>
              
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="flex flex-col sm:flex-row gap-6 justify-center lg:justify-start"
              >
                <button
                  onClick={handleShopNow}
                  className="bg-white text-green-600 px-10 py-4 rounded-xl font-bold text-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-2xl inline-flex items-center justify-center"
                >
                  Shop Now
                  <ArrowRight size={24} className="ml-3" />
                </button>
                <Link
                  to="/about"
                  className="border-2 border-white text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-white hover:text-green-600 transition-all duration-300 transform hover:scale-105 inline-flex items-center justify-center"
                >
                  Learn More
                </Link>
              </motion.div>
            </motion.div>
            
            {/* Right Content - Stats Cards */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex justify-center lg:justify-end"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-lg">
                {/* Stats Card 1 */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.8 }}
                  className="bg-white bg-opacity-95 backdrop-blur-sm rounded-2xl p-6 shadow-2xl border border-white border-opacity-20"
                >
                  <div className="text-center">
                    <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                      <Leaf size={32} className="text-green-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-2">Eco-Friendly</h3>
                    <p className="text-gray-600 text-sm">Every purchase helps the planet</p>
                  </div>
                </motion.div>
                
                {/* Stats Card 2 */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 1.0 }}
                  className="bg-white bg-opacity-95 backdrop-blur-sm rounded-2xl p-6 shadow-2xl border border-white border-opacity-20"
                >
                  <div className="text-center">
                    <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                      <TrendingUp size={32} className="text-blue-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-2">Carbon Neutral</h3>
                    <p className="text-gray-600 text-sm">Reducing emissions daily</p>
                  </div>
                </motion.div>
                
                {/* Stats Card 3 */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 1.2 }}
                  className="bg-white bg-opacity-95 backdrop-blur-sm rounded-2xl p-6 shadow-2xl border border-white border-opacity-20 sm:col-span-2"
                >
                  <div className="text-center">
                    <div className="bg-purple-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                      <Award size={32} className="text-purple-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-2">Trusted Platform</h3>
                    <p className="text-gray-600 text-sm">Join thousands of eco-conscious customers</p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
        
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Shop by Category</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                Discover our carefully curated collection of sustainable products across various eco-friendly categories
              </p>
            </motion.div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {categories.map((category, index) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.03, y: -5 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleCategoryClick(category.id)}
                className="group cursor-pointer"
              >
                <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-green-200 relative overflow-hidden">
                  {/* Background Pattern */}
                  <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-green-100 to-transparent rounded-bl-3xl opacity-50"></div>
                  
                  {/* Category Icon */}
                  <div className="relative z-10">
                    <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                      <span className="text-2xl">{category.icon}</span>
                    </div>
                    
                    {/* Category Info */}
                    <div className="text-left">
                      <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-green-600 transition-colors duration-300">
                        {category.name}
                      </h3>
                      <p className="text-gray-500 mb-4 text-sm">
                        {category.count} {category.count === 1 ? 'product' : 'products'}
                      </p>
                      
                      {/* Explore Button */}
                      <div className="flex items-center text-green-600 font-semibold text-sm group-hover:text-green-700 transition-colors duration-300">
                        <span>Explore Collection</span>
                        <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                      </div>
                    </div>
                  </div>
                  
                  {/* Hover Effect Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-green-500 to-green-600 opacity-0 group-hover:opacity-5 transition-opacity duration-300 rounded-2xl"></div>
                </div>
              </motion.div>
            ))}
          </div>
          
          {/* View All Categories Button */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <button
              onClick={() => navigate('/products')}
              className="bg-gradient-to-r from-green-600 to-green-700 text-white px-8 py-4 rounded-xl font-bold text-lg hover:from-green-700 hover:to-green-800 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl inline-flex items-center"
            >
              View All Categories
              <ArrowRight size={20} className="ml-3" />
            </button>
          </motion.div>
        </div>
      </section>

        {/* Featured Products */}
        <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Featured Products</h2>
              <p className="text-gray-600">Handpicked eco-friendly products for you</p>
            </div>
            <button
              onClick={handleShopNow}
              className="text-primary-600 hover:text-primary-700 font-semibold flex items-center"
            >
              View All
              <ArrowRight size={20} className="ml-1" />
            </button>
          </div>
          
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.slice(0, 6).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
        </section>

        {/* Daily Deals */}
        <section className="py-16 bg-gradient-to-r from-yellow-50 to-orange-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <div className="flex items-center justify-center mb-4">
                <Zap size={32} className="text-yellow-500 mr-3" />
                <h2 className="text-3xl font-bold text-gray-900">Daily Deals</h2>
              </div>
              <p className="text-gray-600">Limited time offers on eco-friendly products</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.slice(0, 4).map((product) => (
                <motion.div
                  key={product.id}
                  whileHover={{ scale: 1.02 }}
                  className="card overflow-hidden relative"
                >
                  <div className="absolute top-3 left-3 z-10">
                    <div className="bg-red-500 text-white text-xs px-2 py-1 rounded font-semibold">
                      DEAL
                    </div>
                  </div>
                  
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-32 object-cover"
                  />
                  
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 mb-2 text-sm line-clamp-2">{product.name}</h3>
                    
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <span className="text-lg font-bold text-red-600">₹{product.price.toLocaleString('en-IN')}</span>
                        <span className="text-sm text-gray-500 line-through">₹{product.originalPrice.toLocaleString('en-IN')}</span>
                      </div>
                      <div className="flex">
                        {renderStars(product.rating)}
                      </div>
                    </div>
                    
                    <button 
                      onClick={() => handleProductClick(product.id)}
                      className="w-full bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded-lg font-semibold transition-colors"
                    >
                      {isAuthenticated ? 'Buy Now' : 'Login to Buy'}
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Seller Promotion Section */}
        <section className="py-16 bg-gradient-to-r from-green-600 to-primary-700 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-4xl font-bold mb-6">
                  Start Selling on <br />
                  <span className="text-green-200">EcoBazaarX</span>
                </h2>
                <p className="text-xl mb-8 text-green-100">
                  Join thousands of eco-conscious sellers making a difference while growing their business. Sell sustainable products to customers who care about the planet.
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  <div className="flex items-start">
                    <div className="bg-green-500 rounded-full p-2 mr-4 mt-1">
                      <Award size={20} className="text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Zero Commission</h4>
                      <p className="text-green-100 text-sm">Start selling without any upfront costs or hidden fees</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="bg-green-500 rounded-full p-2 mr-4 mt-1">
                      <TrendingUp size={20} className="text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Grow Your Business</h4>
                      <p className="text-green-100 text-sm">Reach millions of eco-conscious customers</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="bg-green-500 rounded-full p-2 mr-4 mt-1">
                      <Leaf size={20} className="text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Eco-Friendly Focus</h4>
                      <p className="text-green-100 text-sm">Sell products that make a positive impact</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="bg-green-500 rounded-full p-2 mr-4 mt-1">
                      <Heart size={20} className="text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Support & Tools</h4>
                      <p className="text-green-100 text-sm">Get the tools and support you need to succeed</p>
                    </div>
                  </div>
                </div>
                
                <button
                  onClick={handleSellerRegister}
                  className="bg-white text-green-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-green-50 transition-colors inline-flex items-center shadow-lg"
                >
                  Start Selling Today
                  <ArrowRight size={24} className="ml-3" />
                </button>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="flex justify-center"
              >
                <div className="relative">
                  <div className="w-80 h-80 bg-green-500 rounded-full opacity-20 absolute -top-4 -right-4"></div>
                  <div className="w-80 h-80 bg-green-400 rounded-full opacity-30 absolute -bottom-4 -left-4"></div>
                  <div className="relative z-10 bg-white rounded-2xl p-8 shadow-2xl">
                    <div className="text-center">
                      <div className="bg-green-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
                        <TrendingUp size={40} className="text-green-600" />
                      </div>
                      <h3 className="text-2xl font-bold text-gray-800 mb-4">Ready to Start?</h3>
                      <div className="space-y-3 text-left">
                        <div className="flex items-center">
                          <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                          <span className="text-gray-600">Create your seller account</span>
                        </div>
                        <div className="flex items-center">
                          <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                          <span className="text-gray-600">List your eco-friendly products</span>
                        </div>
                        <div className="flex items-center">
                          <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                          <span className="text-gray-600">Start earning from day one</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </div>
    );
  };

  export default Home;
