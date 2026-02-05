import { Product } from './ProductItem';
import '../styles/ProductList.css';

export function ProductList({ products, filter, onToggleStock, onDelete }) {
    const filteredProducts = products.filter(product => {
        if (filter === 'inStock') return product.instock;
        if (filter === 'outOfStock') return !product.instock;
        return true;
    });

    return (
        <div className="product-list-container">
            {filteredProducts.length === 0 ? (
                <p className="empty-message">No products found.</p>
            ) : (
                <div className="products-grid">
                    {filteredProducts.map(product => (
                        <Product 
                            key={product.id} 
                            props={product} 
                            onToggleStock={onToggleStock}
                            onDelete={onDelete}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}
