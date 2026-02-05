import { useState } from 'react';
import '../styles/ProductForm.css';

export function ProductForm({ onAddProduct, nextId }){
    const [name, setName] = useState('');
    const [price, setPrice] = useState('');
    const [category, setCategory] = useState('Electronics');
    const [instock, setInstock] = useState(true);

    const categories = ['Electronics', 'Accessories', 'Clothing', 'Books', 'Home'];

    const handleSubmit = (e) => {
        e.preventDefault();
        
        if (name && price) {
            const newProduct = {
                id: nextId,
                name: name,
                price: parseFloat(price),
                instock: instock,
                category: category
            };
            
            onAddProduct(newProduct);
            
            setName('');
            setPrice('');
            setCategory('Electronics');
            setInstock(true);
        }
    };

    return(
        <form onSubmit={handleSubmit} className="product-form">
            <div className="form-field">
                <label>Product Name</label>
                <input 
                    type="text" 
                    placeholder="Enter name" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />
            </div>
            <div className="form-field">
                <label>Price</label>
                <input 
                    type="number" 
                    placeholder="0.00" 
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    step="0.01"
                    min="0"
                    required
                />
            </div>
            <div className="form-field">
                <label>Category</label>
                <select 
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                >
                    {categories.map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                    ))}
                </select>
            </div>
            <div className="form-field checkbox">
                <label>
                    <input 
                        type="checkbox" 
                        checked={instock}
                        onChange={(e) => setInstock(e.target.checked)}
                    /> 
                    In Stock
                </label>
            </div>
            <button type="submit" className="btn-submit">Add Product</button>
        </form>
    )
}
       
        

