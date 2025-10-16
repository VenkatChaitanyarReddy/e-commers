import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Loader } from "../components/Loader";

const ProductList = () => {
  let [product, setProduct] = useState([]);
  let [page, setPage] = useState(1);
  let [search, setSearch] = useState("");
  let [category, setCategory] = useState("");
  let [categories, setCategories] = useState([]);
  let [totalp, setTotalp] = useState(0);
  let totalCards = 12;

  useEffect(() => {
    async function datap() {
      let { data } = await axios.get(
        "https://dummyjson.com/products/category-list"
      );
      setCategories(data);
    }
    datap();
  }, []);

  useEffect(() => {
    async function fetchData() {
      let url = "";

      if (category) {
        url = `https://dummyjson.com/products/category/${category}`;
      } else if (search) {
        url = `https://dummyjson.com/products/search?q=${search}`;
      } else {
        url = `https://dummyjson.com/products?limit=120`;
      }

      let { data } = await axios.get(url);
      let allproductsdata = data.products || [];
      setTotalp(allproductsdata.length);

      let paginationData = allproductsdata.slice(
        (page - 1) * totalCards,
        page * totalCards
      );
      setProduct(paginationData);
    }
    fetchData();
  }, [page, search, category]);

  let totalpview = Math.ceil(totalp / totalCards);

  let cardvarient = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 },
  };

  const navigate = useNavigate();

  return (
    <div className="container justify-content-center">
      <div className="row">
        {product.length > 0 ? (
          <div className="container my-4">
            <div className="row justify-content-center mb-4">
              <div className="col-md-4 mb-2">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Search products..."
                  value={search}
                  onChange={(e) => {
                    setPage(1);
                    setSearch(e.target.value);
                    setCategory("");
                  }}
                />
              </div>

              <div className="col-md-4 mb-2">
                <select
                  className="form-control"
                  value={category}
                  onChange={(e) => {
                    setPage(1);
                    setSearch("");
                    setCategory(e.target.value);
                  }}
                >
                  <option value="">All categories</option>
                  {categories.map((cat, i) => (
                    <option value={cat} key={i}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="row">
              <AnimatePresence>
                {product.map((item, i) => (
                  <motion.div
                    className="col-md-3 col-sm-6 mb-4"
                    key={item.id}
                    variants={cardvarient}
                    initial="hidden"
                    animate="visible"
                    exit={{ opacity: 0, y: -50 }}
                    transition={{ duration: 2, delay: i * 0.3 }}
                  >
                    <div
                      className="card h-100"
                      onClick={() => navigate(`/product/${item.id}`)}
                      style={{ cursor: "pointer" }}
                    >
                      <img
                        src={item.thumbnail}
                        alt={item.title}
                        className="card-img-top"
                        style={{ height: "180px", objectFit: "cover" }}
                        loading="lazy"
                      />
                      <div className="card-body">
                        <h5 className="card-title">{item.title}</h5>
                        <p className="card-text text-truncate">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        ) : (
          <center className="mt-5">
            <Loader />
          </center>
        )}
      </div>

      <div className="row justify-content-center my-5">
        {totalpview > 1 &&
          Array.from({ length: totalpview }, (_, i) => i + 1).map((btn) => (
            <div className="col-auto" key={btn}>
              <button
                className={`btn ${
                  page === btn ? "btn-primary" : "btn-outline-primary"
                } mx-1`}
                onClick={() => setPage(btn)}
              >
                {btn}
              </button>
            </div>
          ))}
      </div>
    </div>
  );
};

export default ProductList;
