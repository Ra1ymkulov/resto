"use client";
import { useState } from "react";
import scss from "./Home.module.scss";
import { data } from "@/src/shared/api";
import { Card } from "@/src/components/card/Card";
import { Category } from "@/src/shared/types";
type CategoryType = Category["category"];
const Home = () => {
  const [categories, setCategories] = useState<CategoryType>("pizza");
  const currentSection = data.find((item) => item.category === categories);
  return (
    <div className={scss.home}>
      <div className={scss.header}>
        <div className="container">
          <div className={scss.contentHeader}>
            <h1 className={scss.menutitle}>Меню</h1>
            <div className={scss.categories}>
              {data.map((item, index) => (
                <h4
                  className={item.category === categories ? scss.active : ""}
                  key={index}
                  onClick={() => setCategories(item.category as CategoryType)}
                >
                  {item.title}
                </h4>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="container">
        <div className={scss.content}>
          <div className={scss.menu}>
            {currentSection?.items.map((item, index) => (
              <Card
                key={item.id}
                item={item}
                category={categories}
                reverse={index % 2 !== 0}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
