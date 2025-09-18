import React, { useState, useEffect } from "react";
import style from "./product.module.css";
import Layout from "../../Layout/Layout";
import { useParams } from "react-router-dom";
import axios from "axios";
import ProductCard from "../../Components/Product/ProductCard";
import { productUrl } from "../../Api/endPoints";
import Loader from "../../Components/Loader/Loader";
const ProductDetail = () => {
  const {productId}=useParams()
  const[isLoading ,setisLoading]= useState(false)
  const [product, setProduct]=useState({})
  
  useEffect(() => {
    setisLoading(true)
    axios
      .get(`${productUrl}/products/${productId}`)
      .then((res) => {
        setProduct(res.data);
        setisLoading(false)
      })
      .catch((err) => {
        console.log(err);
        setisLoading(false)
      });
  }, [productId]);
  return (
    <Layout>
      {isLoading?(<Loader/>):(<ProductCard product={product}   
      flex={true}
      renderDesc={true}
      renderAdd={true}
      
      />)}
      
    </Layout>
  );
};

export default ProductDetail;
