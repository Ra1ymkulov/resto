import { LuCircleSlash2 } from "react-icons/lu";

import scss from "./Card.module.scss";
import {
  AnyItem,
  Category,
  ChickenItem,
  MixItem,
  PizzaItem,
  SimpleItem,
} from "@/src/shared/types";

interface CardProps {
  item: AnyItem;
  category: Category["category"];
  reverse?: boolean;
}

export const Card = ({ item, category, reverse }: CardProps) => {
  switch (category) {
    case "spicy_chicken":
    case "chicken": {
      const i = item as ChickenItem;
      return (
        <div className={`${scss.card} ${reverse ? scss.reverse : ""}`}>
          <img loading="lazy" className={scss.image} src={i.image} />
          <div
            className={`${scss.content} ${reverse ? scss.contentReverse : ""}`}
          >
            <h1 className={scss.title}>{i.name}</h1>
            <p className={scss.text}>{i.count}</p>
            <p className={scss.text}>{i.price} сом</p>
          </div>
        </div>
      );
    }

    case "mix": {
      const i = item as MixItem;
      return (
        <div className={scss.cardMix}>
          <img loading="lazy" className={scss.image} src={i.image} />
          <div className={scss.content}>
            <h1 className={scss.title}>{i.name}</h1>
            <p className={scss.text}>{i.description}</p>
            <p className={scss.text}>{i.price} сом</p>
          </div>
        </div>
      );
    }

    case "sushi":
    case "fastfood": {
      const i = item as SimpleItem;
      return (
        <div className={`${scss.card} ${reverse ? scss.reverse : ""}`}>
          <img loading="lazy" className={scss.image} src={i.image} />
          <div
            className={`${scss.content} ${reverse ? scss.contentReverse : ""}`}
          >
            <h1 className={scss.title}>{i.name}</h1>
            <p className={scss.text}>{i.price} сом</p>
          </div>
        </div>
      );
    }
    case "wok": {
      const i = item as SimpleItem;
      return (
        <div className={`${scss.cardWok} ${reverse ? scss.reverse : ""}`}>
          <img loading="lazy" className={scss.imageWok} src={i.image} />
          <div
            className={`${scss.content} ${reverse ? scss.contentReverse : ""}`}
          >
            <h1 className={scss.title}>{i.name}</h1>
            <p className={scss.text}>{i.price} сом</p>
          </div>
        </div>
      );
    }

    default: {
      const i = item as PizzaItem;
      return (
        <div className={`${scss.cardPizza} ${reverse ? scss.reverse : ""}`}>
          <img loading="lazy" className={scss.image} src={i.image} />
          <div
            className={`${scss.contentPizza} ${
              reverse ? scss.contentReverse : ""
            }`}
          >
            <h1 className={scss.title}>{i.name}</h1>
            <div className={scss.totalPrice}>
              <div className={scss.sizes}>
                {i.size.map((s) => (
                  <p key={s.id} className={scss.text}>
                    <LuCircleSlash2 />
                    {s.size}
                  </p>
                ))}
              </div>
              <div className={scss.prices}>
                {i.price.map((p) => (
                  <p className={scss.text} key={p.id}>
                    {p.price} сом
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      );
    }
  }
};
