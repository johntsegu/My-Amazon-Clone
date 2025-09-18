// import React from "react";
// import Rating from "@mui/material/Rating";
// import CurrencyFormat from "../CurrencyFormat/CurrencyFormat";
// import { Link } from "react-router-dom";
// import style from "./product.module.css";
// const ProductCard = ({ product }) => {
//   const { image, title, id, rating, price } = product || {};
//   return (
//     <div className={style.card_container}>
//       <Link to={`/products/${id}`}>
//         <img src={image} alt="" />
//       </Link>
//       <div>
//         <h3>{title}</h3>
//         <div className={style.rating}>
//           {/* rating */}
//           <Rating value={rating.rate} precision={1} />
//           {/* count */}
//           <small>{rating.count}</small>
//         </div>
//         <div>
//           {/* price */}
//           <CurrencyFormat amount={price} />
//         </div>
//         <button className={style.button}>add to cart</button>
//       </div>
//     </div>
//   );
// };

// export default ProductCard;
import React, { useContext } from "react";
import Rating from "@mui/material/Rating";
import CurrencyFormat from "../CurrencyFormat/CurrencyFormat";
import { Link } from "react-router-dom";
import style from "./product.module.css";
import { DataContext } from "../DataProvider/DataPrrovider";
import { Type } from "../../Utility/actiontype";
import ListItem from "@mui/material/ListItem";

const ProductCard = ({ product, flex, renderDesc,renderAdd }) => {
  // ✅ default rating object to avoid crash
  const {
    image,
    title,
    id,
    rating = { rate: 0, count: 0 },
    price,
    description,
    
  } = product;

  const [state, dispatch] = useContext(DataContext);

  const addTocart = () => {
    dispatch({
      type: Type.ADD_TO_BASKET,
      item: {
        image,
        title,
        id,
        rating,
        price,
        description,
      },
    });
  };

  return (
    <div
      className={`${style.card_container} ${flex ? style.product_flexed : ""}`}
    >
      <Link to={`/products/${id}`}>
        <img src={image} alt={title} />
      </Link>

      <div>
        <h3>{title}</h3>
        {renderDesc && <div style={{ maxwidth: "750px" }}>{description}</div>}

        <div className={style.rating}>
          <Rating value={rating?.rate} precision={1} />
          <small>{rating?.count}</small>
        </div>

        <div>
          <CurrencyFormat amount={price} />
        </div>

        {renderAdd && (
          <button className={style.button} onClick={addTocart}>
            Add to Cart
          </button>
        )}
      </div>
    </div>
  );
};

export default ProductCard;
