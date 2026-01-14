// import { Link } from "react-router-dom";

// export default function ProductCard({ product }) {
//   return (
//     <div style={{ border: "1px solid #ccc", padding: "15px", width: "200px" }}>
//       <img src={product.imageUrl} width="100%" />
//       <h4>{product.name}</h4>
//       <p>{product.category}</p>
//       <p>₹{product.price}</p>
//       <Link to={`/products/${product._id}`}>View Details</Link>
//     </div>
//   );
// }

import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  return (
    <div className="card">
      <img src={product.imageUrl} alt={product.name} />
      <h4>{product.name}</h4>
      <p>{product.category}</p>
      <p><strong>₹{product.price}</strong></p>
      <Link to={`/products/${product._id}`}>View Details</Link>
    </div>
  );
}
