import React, { useContext } from "react";
import style from "./header.module.css";
import { Link } from "react-router-dom";
import amazon_logo from "../../../public/amazon_PNG11.png";
import { CiSearch } from "react-icons/ci";
import { IoLocationOutline } from "react-icons/io5";
import { FaShoppingCart } from "react-icons/fa";
import LowerHeader from "./LowerHeader";
import { DataContext } from "../DataProvider/DataPrrovider";
const Header = () => {








 const [{basket}, dispatch]= useContext(DataContext)
 const totalItem = basket?.reduce((amount,item)=>{
  return item.amount + amount
 },0)
  return (
    <section className={style.fixed}>
      <section>
        <div className={style.header_container}>
          {/* Logo */}
          <div className={style.logo_container}>
            <Link to = "/">
              <img src={amazon_logo} alt="Amazon Logo" />
            </Link>
            {/* icon deliver */}
            <div className={style.delivery}>
              <span>
                <IoLocationOutline />
              </span>
              <div >
                <p>Delivered to</p>
                <span>Ethiopia</span>
              </div>
            </div>
          </div>
          {/* search section */}
          <div className={style.search}>
            <select name="" id="">
              <option value="">All</option>
            </select>
            <input type="text" id="" placeholder="search product..." />
            {/* icon */}
            <CiSearch size={25} />
          </div>
          <div className={style.order_container}>
            <a href="" className={style.language}>
              <img
                src="https://pngimg.com/uploads/flags/flags_PNG14655.png"
                alt=""
              />

              <select name="" id="">
                <option value="">EN</option>
              </select>
            </a>

            <Link to="/auth">
              <p>Sign In</p>
              <span>Account & Lists</span>
            </Link>
            {/* orders */}
            <Link to="/orders">
              <p>returns</p>
              <span>& Orders</span>
            </Link>
            {/* cart */}
            <Link to="/cart"className={style.cart}>
              <FaShoppingCart size={35}/>
              <span>{totalItem}</span>
            </Link>
          </div>
        </div>
      </section>
      <LowerHeader/>
    </section>
  );
};

export default Header;
