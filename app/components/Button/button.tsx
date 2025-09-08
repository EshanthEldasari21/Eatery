"use client";
import { useRouter } from 'next/navigation';
import React from 'react';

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

const Button: React.FC<Props> = ({ item }) => {
  const router = useRouter();

  const orderItem = () => {
    const query = new URLSearchParams({
      id: item.id,
      name: item.name,
      image: item.image,
      restaurant: item.restaurant,
      rating: item.rating.toString(),
      category: item.category,
      price: item.price.toString(),
    }).toString();

    router.push(`/orderPage?${query}`);
  };

  return (
    <button
      onClick={orderItem}
      style={{
        padding: "8px",
        color: "white",
        backgroundColor: "rgb(142, 27, 27)",
        border: "none",
        borderRadius: "8px",
        marginTop: "8px",
        marginBottom: "4px",
        cursor: "pointer"
      }}
    >
      Order Now
    </button>
  );
};

export default Button;
