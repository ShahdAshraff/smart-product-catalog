import { useMemo } from 'react';
import '../styles/Stats.css';

export function Stats({ products }) {
    const stats = useMemo(() => {
        const total = products.length;
        const inStock = products.filter(p => p.instock).length;
        const outOfStock = products.filter(p => !p.instock).length;
        const totalValue = products.reduce((sum, p) => sum + p.price, 0);

        return { total, inStock, outOfStock, totalValue };
    }, [products]);

    return (
        <div className="stats-container">
            <div className="stat-card">
                <div className="stat-value">{stats.total}</div>
                <div className="stat-label">Total Products</div>
            </div>
            <div className="stat-card">
                <div className="stat-value in-stock">{stats.inStock}</div>
                <div className="stat-label">In Stock</div>
            </div>
            <div className="stat-card">
                <div className="stat-value out-of-stock">{stats.outOfStock}</div>
                <div className="stat-label">Out of Stock</div>
            </div>
            <div className="stat-card">
                <div className="stat-value total-value">${stats.totalValue.toFixed(2)}</div>
                <div className="stat-label">Total Value</div>
            </div>
        </div>
    );
}
