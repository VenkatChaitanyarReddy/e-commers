import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { Loader } from "../components/Loader";

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    async function fetchProduct() {
      const { data } = await axios
        .get(`https://dummyjson.com/products/${id}`)
        .catch((error) => console.error("Error fetching product:", error));
      setProduct(data);
    }
    fetchProduct();
  }, [id]);

  if (!product) {
    return (
      <center className="mt-5">
        <Loader />
      </center>
    );
  }

  return (
    <div className="container my-5">
      <Link to="/Products" className="btn btn-outline-primary mb-3">← Back</Link>
      <div className="row">
        <div className="col-md-5">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="img-fluid rounded"
          />
        </div>
        <div className="col-md-7">
          <h2>{product.title}</h2>
          <p>{product.description}</p>
          <mark>💰 Price: ${product.price}</mark>
          <p><strong>Brand:</strong> {product.brand}</p>
          <p><strong>Category:</strong> {product.category}</p>
          <p><strong>Rating:</strong> ⭐ {product.rating}</p>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
