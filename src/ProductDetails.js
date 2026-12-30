import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";


export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    const fetchProducts = () => {
      fetch(`https://fakestoreapi.com/products/${id}`)
        .then((response) => {
          return response.json();
        })
        .then((result) => {
          setProduct(result);
          console.log(result);
        });
    };

    fetchProducts();
  }, [id]);

  if (!product) return null;

  return (
    <div className="details-page">
      <button className="back-btn" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <div className="details-card">
        <div className="details-image">
          <img src={product.image} alt={product.title} />
        </div>

        <div className="details-info">
          <span className="details-category">{product.category}</span>
          <h2 className="details-title">{product.title}</h2>
          <p className="details-price">${product.price}</p>
          <p className="details-rating">
            ⭐ {product.rating.rate} <span>({product.rating.count} reviews)</span>
          </p>
          <p className="details-description">{product.description}</p>
        </div>
      </div>
    </div>
  );
}