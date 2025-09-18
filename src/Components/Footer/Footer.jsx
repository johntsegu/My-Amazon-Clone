import React from "react";
import style from "./footer.module.css";
import { Link } from "react-router-dom";
import Header from "../Header/Header";
import amazon_logo from "../../../public/amazon_PNG11.png";
const Footer = () => {
  return (
    <>
      <section className={style.back_top}>
        <Link to="/">
          {" "}
          <p>Back to top</p>
        </Link>
      </section>
      <section className={style.container}>
        <div className={style.inner_container}>
          <div>
            <ul>
              <li>
                <strong>Get to Know Us</strong>
              </li>
              <li>Careers</li>
              <li>Blog</li>
              <li>About Amazon</li>
              <li>Investor Relations</li>
              <li>Amazon Devices</li>
              <li>Amazon Science</li>
            </ul>
          </div>
          <div>
            <ul>
              <li>
                <strong>Make Money with Us</strong>
              </li>
              <li>Sell products on Amazon</li>
              <li>Sell on Amazon Business</li>
              <li>Sell apps on Amazon</li>
              <li>Become an Affiliate</li>
              <li>Advertise Your Products</li>
              <li>Self-Publish with Us</li>
              <li>Host an Amazon Hub</li>
              <li>› See More Make Money with Us</li>
            </ul>
          </div>
          <div>
            <ul>
              <li>
                <strong>Amazon Payment Products</strong>
              </li>
              <li>Amazon Business Card</li>
              <li>Shop with Points</li>
              <li>Reload Your Balance</li>
              <li>Amazon Currency Converter</li>
            </ul>
          </div>
          <div>
            <ul>
              <li>
                <strong>Let Us Help You</strong>
              </li>
              <li>Amazon and COVID-19</li>
              <li>Your Account</li>
              <li>Your Orders</li>
              <li>Shipping Rates & Policies</li>
              <li>Returns & Replacements</li>
              <li>Manage Your Content and Devices</li>
              <li>Help</li>
            </ul>
          </div>
        </div>

        <hr />
      </section>
      <div className={style.btn_footer}>
        <ul>
          <li>
            <img src={amazon_logo} alt="" />
          </li>
          <li>
            <span>English</span>
          </li>
          <li>
            <span>$ USD-U.S. Dollar</span>
          </li>
          <li>
            <span>United States</span>
          </li>
        </ul>
      </div>
    </>
  );
};

export default Footer;
