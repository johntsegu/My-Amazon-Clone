import React, { useContext } from "react";
import style from "./cart.module.css";
import Layout from "../../Layout/Layout";
import { DataContext } from "../../Components/DataProvider/DataPrrovider";
import ProductCard from "../../Components/Product/ProductCard";
import CurrencyFormat from "../../Components/CurrencyFormat/CurrencyFormat";
import { Link } from "react-router-dom";
import { Type } from "../../Utility/actiontype";
import { FiArrowDownCircle } from "react-icons/fi";
import { FiArrowUpCircle } from "react-icons/fi";
const Cart = () => {
  const [{ basket }, dispatch] = useContext(DataContext);
  const total = basket.reduce((amount, item) => {
    return item.price * item.amount + amount;
  }, 0);
  console.log(basket);

  const increment = (item) => {
    dispatch({
      type: Type.ADD_TO_BASKET,
      item,
    });
  };

  const decrement = (id) => {
    dispatch({
      type: Type.REMOVE_FROM_BASKET,
      id,
    });
  };

  return (
    <Layout>
      <section className={style.container}>
        <div className={style.cart_container}>
          <h2>Hello</h2>
          <h3>Your shopping bascket</h3>
          <hr />
          {basket?.length == 0 ? (
            <p>Opps ! No item in your cart</p>
          ) : (
            basket?.map((item, i) => {
              return (
                <section className={style.cart_product}>
                  <ProductCard
                    key={i}
                    product={item}
                    renderDesc={true}
                    renderAdd={false}
                    flex={true}
                  />
                  <div className={style.btn_container}>
                    <button onClick={() => increment(item)}><FiArrowUpCircle size={30}/></button>
                    <span>{item.amount}</span>
                    <button onClick={() => decrement(item.id)}><FiArrowDownCircle size={30}/></button>
                  </div>
                </section>
              );
            })
          )}
        </div>

        {basket?.length !== 0 && (
          <div className={style.subtotal}>
            <div>
              <p>Suptotal ({basket?.length} items)</p>

              <CurrencyFormat amount={total} />
            </div>
            <span>
              <input type="checkbox" />
              <small>This order contains a gift</small>
            </span>
            <Link to="/Payments">continue to checkbox</Link>
          </div>
        )}
      </section>
    </Layout>
  );
};

export default Cart;
