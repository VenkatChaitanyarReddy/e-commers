export const Card = ({ title, price, img, storage, disc, available }) => {
  return (
    <div className="card shadow-sm" style={{ width: "18rem" }}>
      <img src={img} className="card-img-top" alt={title} />
          <div className="card-body d-flex flex-column">
                <h5 className="card-title">{title}</h5>
                <b>{storage}</b>
                <mark>{price}</mark>
                <p>{disc}</p>
                <span
                  style={{
                    padding: "5px 10px",
                    borderRadius: "10px",
                    fontWeight: "bold",
                    alignSelf: "flex-start",
                    backgroundColor: available === "In Stock" ? "lightgreen" : "lightcoral",
                    color: available === "In Stock" ? "green" : "darkred"
                  }}
                >
                  {available}
                </span>
          </div>
    </div>
  );
};
