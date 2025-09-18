import React from "react";
import "react-responsive-carousel/lib/styles/carousel.min.css"; // requires a loader
import { Carousel } from "react-responsive-carousel";
import style from "./carousel.module.css";
import { img } from "./data";
const CarouselEffect = () => {
  return (
    <div>
      <Carousel
        autoPlay={true}
        infiniteLoop={true}
        showIndicators={false}
        showThumbs={false}
      >
        {img.map((imageLink) => {
          return <img src={imageLink} />;
        })}
      </Carousel>
      <div className={style.hero_image}></div>
    </div>
  );
};

export default CarouselEffect;
