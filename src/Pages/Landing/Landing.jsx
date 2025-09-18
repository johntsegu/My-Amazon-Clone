import React from "react";
import CarouselEffect from "../../Components/Carouse/Carousel";
import Category from "../../Components/Category/Category";
import Product from "../../Components/Product/Product";
import Layout from "../../Layout/Layout";


const Landing = () => {
  return (
    <Layout>
      <CarouselEffect />
      <Category />
      <Product />
    
    </Layout>
  );
};

export default Landing;
