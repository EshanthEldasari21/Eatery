import React from "react";
import Button from "../Button/button"; 
import "./card.css"
type FoodItem = {
  id: string;
  name: string;
  image: string;
  restaurant: string;
  rating: number;
  category: string;
  price: number;
};

type Props = {
  item: FoodItem;
};

const Card: React.FC<Props> = ({ item }) => {
  return (
    <div className="foodCard">
      <img src={item.image} alt={item.name} className="foodImage" />
      <h2 className="foodTitle">{item.name}</h2>
      <div className="cardOptions" style={{marginTop :"-20px"}}>
        <p className="price">₹{item.price}</p>
        <p className="restaurant">{item.restaurant}</p>
        <p className="rating">⭐ {item.rating}</p>
      </div>
      <Button item={item}/>
    </div>
  );
};

export default Card;
