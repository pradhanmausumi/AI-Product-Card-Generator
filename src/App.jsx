import { useState } from 'react';
import './App.css';

export default function App() {
  const [productName, setProductName] = useState('');
  const [category, setCategory] = useState('');
  const [loading, setLoading] = useState(false);
  const [productCard, setProductCard] = useState(null);
  const [error, setError] = useState('');

  const generateProductCard = async () => {
    if (!productName.trim() || !category.trim()) {
      setError('Please enter both product name and category');
      return;
    }

    setLoading(true);
    setError('');
    setProductCard(null);

    // Simulate AI generation with realistic data
    setTimeout(() => {
      try {
        const mockData = {
          title: productName,
          description: `Experience premium quality with ${productName}. Perfect for ${category.toLowerCase()} enthusiasts, this product combines cutting-edge technology with elegant design. Ideal for daily use and professional applications.`,
          keywords: [
            category,
            'Premium Quality',
            'Best Seller',
            'High Performance'
          ],
          price: '$' + (Math.floor(Math.random() * 200) + 50).toFixed(2),
          rating: (4 + Math.random()).toFixed(1) + ' out of 5'
        };

        setProductCard(mockData);
      } catch (err) {
        setError('An error occurred. Please try again.');
      } finally {
        setLoading(false);
      }
    }, 1500);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !loading) {
      generateProductCard();
    }
  };

  return (
    <div className="app">
      <div className="container">
        <h1>AI Product Card Generator</h1>
        <p className="subtitle">Enter product details to generate a styled card with AI</p>

        <div className="input-section">
          <div className="input-group">
            <label htmlFor="productName">Product Name</label>
            <input
              id="productName"
              type="text"
              placeholder="e.g., Wireless Headphones"
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
              onKeyPress={handleKeyPress}
              disabled={loading}
            />
          </div>

          <div className="input-group">
            <label htmlFor="category">Category</label>
            <input
              id="category"
              type="text"
              placeholder="e.g., Electronics"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              onKeyPress={handleKeyPress}
              disabled={loading}
            />
          </div>

          <button 
            onClick={generateProductCard} 
            disabled={loading}
            className="generate-btn"
          >
            {loading ? 'Generating...' : 'Generate Details'}
          </button>

          {error && <div className="error">{error}</div>}
        </div>

        {loading && (
          <div className="loading-indicator">
            <div className="spinner"></div>
            <p>AI is generating your product card...</p>
          </div>
        )}

        {productCard && !loading && (
          <div className="product-card">
            <div className="product-header">
              <h2>{productCard.title}</h2>
              <span className="category-badge">{category}</span>
            </div>
            
            <p className="description">{productCard.description}</p>
            
            <div className="keywords">
              {productCard.keywords.map((keyword, index) => (
                <span key={index} className="keyword-tag">{keyword}</span>
              ))}
            </div>

            <div className="product-footer">
              <div className="price">{productCard.price}</div>
              <div className="rating">⭐ {productCard.rating}</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}