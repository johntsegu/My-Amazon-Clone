import React from "react";
import { categoryInfo } from "./CategoryFullinfo";
import CategorycCard from "./CategorycCard";
import style from "./category.module.css"
const Category = () => {
  return (
    <section className={style.category_container}>
      {categoryInfo?.map((infos) => (
        <CategorycCard  data={infos} />
      ))}
    </section>
  );
};

export default Category;
