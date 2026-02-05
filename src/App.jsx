import { useState, useEffect } from 'react'
import './App.css'
import { ProductList } from './components/ProductList'
import { ProductForm } from './components/ProductForm'
import { Stats } from './components/Stats'

function App() {
  const [products, setProducts] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [nextId, setNextId] = useState(4);

  // useEffect - Load initial products on mount (simulating API call)
  useEffect(() => {
    console.log('useEffect [MOUNT]: Loading initial products...');
    
    setTimeout(() => {
      const savedProducts = localStorage.getItem('products');
      
      if (savedProducts) {
        setProducts(JSON.parse(savedProducts));
      } else {
        const initialProducts = [
          { id: 1, name: "Wireless Headphones", price: 99.99, instock: true, category: "Electronics" },
          { id: 2, name: "Smart Watch", price: 249.99, instock: true, category: "Electronics" },
          { id: 3, name: "Laptop Stand", price: 45.50, instock: false, category: "Accessories" }
        ];
        setProducts(initialProducts);
      }
      
      setLoading(false);
    }, 1000); // Simulating API delay
  }, []); // Empty dependency array - runs once on mount

  // useEffect - Save products to localStorage whenever they change
  useEffect(() => {
    if (!loading) {
      console.log('useEffect [SAVE]: Saving products to localStorage...');
      localStorage.setItem('products', JSON.stringify(products));
    }
  }, [products, loading]); // Runs when products change

  const addProduct = (newProduct) => {
    setProducts([...products, newProduct]);
    setNextId(nextId + 1);
  };

  const toggleStock = (productId) => {
    setProducts(products.map(product =>
      product.id === productId
        ? { ...product, instock: !product.instock }
        : product
    ));
  };

  const deleteProduct = (productId) => {
    setProducts(products.filter(product => product.id !== productId));
  };

  if (loading) {
    return <div className="loading-container">Loading products...</div>;
  }

  return (
    <div className="app-container">
      <h1 className="app-title">Smart Product Catalog</h1>
      
      <Stats products={products} />
      
      <ProductForm onAddProduct={addProduct} nextId={nextId} />
      
      <div className="filter-buttons">
        <button 
            onClick={() => setFilter('all')}
            className={`filter-btn all ${filter === 'all' ? 'active' : ''}`}
        >All</button>
        <button 
            onClick={() => setFilter('inStock')}
            className={`filter-btn in-stock ${filter === 'inStock' ? 'active' : ''}`}
        >In Stock</button>
        <button 
            onClick={() => setFilter('outOfStock')}
            className={`filter-btn out-of-stock ${filter === 'outOfStock' ? 'active' : ''}`}
        >Out of Stock</button>
      </div>
      
      <ProductList 
        products={products} 
        filter={filter}
        onToggleStock={toggleStock}
        onDelete={deleteProduct}
      />
    </div>
  )
}

export default App
