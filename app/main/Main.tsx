
import Header from "../layout/header/Header";
import React from "react";
import "./main.css";
import { apiCall } from "../services/apiCall";
import { getServerSession } from "next-auth";
import { authOptions } from "../api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";
import Card from "../components/Card/card";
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
  foodItems: FoodItem[];
};

const Main = async () => {
  const foodItems: FoodItem[] = await apiCall();

  const session = await getServerSession(authOptions);
  if (!session) {
    redirect("/register");
  }

  return (
    <div className="home">
      <Header />
      <h3 className="heading">
        Best Seller
        <img
          src="https://editablegifs.com/gifs/gifs/fire-emoji/output.gif?egv=2151"
          alt="🔥" 
        />
      </h3>
      <div className="foodItems">
        {foodItems.slice(0, 10).map((item) => (
          <Card key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
};

export default Main;

