import '../styles/Product.css'

export function Product({ props, onToggleStock, onDelete }){
    return(
         <div className={`container ${props.instock ? 'in-stock' : 'out-of-stock'}`}>
            <p><strong>ID:</strong> {props.id}</p>
            <p><strong>Name:</strong> {props.name}</p>
            <p><strong>Price:</strong> ${props.price.toFixed(2)}</p>
            <p><strong>Category:</strong> {props.category}</p>
            <p className={`status-text ${props.instock ? 'in-stock' : 'out-of-stock'}`}>
                <strong>Status:</strong> {props.instock ? 'In Stock' : 'Out of Stock'}
            </p>
            <div className="product-actions">
                <button onClick={() => onToggleStock(props.id)} className="btn-toggle">
                    Toggle
                </button>
                <button onClick={() => onDelete(props.id)} className="btn-delete">
                    Delete
                </button>
            </div>
         </div>
    )
}