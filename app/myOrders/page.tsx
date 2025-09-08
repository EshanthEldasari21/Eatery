"use client";

import React from "react";
import useFetch from "./apiCall";
import BackArrow from "../components/BackArrow/BackArrow";
type OrderType = {
  quantity: string;
  name: string;
  image: string;
  restaurant: string;
  price: string;
  coupon: string;
  address: string;
  payment: string;
};

const MyOrders = () => {
  const { data, error, loading } = useFetch<OrderType[]>("/api/myOrders");

  if (loading) return <p style={{margin :"250px 550px"}}>Loading orders...</p>;
  if (error) return <p>Error: {error}</p>;
  if (!data || data.length === 0) return <p>No orders found.</p>;

  return (
    <div style={{ margin: "0 auto", paddingLeft : "20px", paddingTop : "10px" }}>
      <div style={{display: "flex", alignItems : "center"}}>
        <BackArrow/>
      <h2>My Orders</h2>
        </div>
      {data.map((order, index) => (
        <div
          key={index}
          style={{
            marginTop: "25px",
            border: "1px solid  rgba(209, 209, 209, 1)",
            borderRadius : "16px",
            boxShadow : "4px 8px 8px rgba(128, 128, 128, 0.26)",
            width: "85%",
            padding: "10px",
            paddingLeft : "20px",
            paddingRight : "15px"
          }}
        >
          <div style={{display : "flex",  gap : "20px"}}>
         <img 
  src={order.image} 
  alt={order.name} 
  width={140} 
  style={{
    height: "auto", 
    objectFit: "cover", 
    marginTop: "10px", 
    borderRadius: "8px"
  }}
/>


           <div>
<p style={{fontSize : "18px"}}><strong>{order.name}</strong> </p>
<div style={{marginTop : "-25px", display : "flex", gap : "20px", fontSize : "15px"}}>
          <p >{order.restaurant}</p>
          <p><strong>Quantity:</strong> {order.quantity}</p>
          <p><strong>Price:</strong> {order.price}</p>
          </div>
          <p style={{marginTop : "-5px", fontSize: "15px"}}><strong>Address:</strong> {order.address}</p>
          <p style={{fontSize : "15px"}}><strong>Payment Method:</strong> {order.payment}</p>
         

           </div>
          
        </div>
        </div>
      ))}
    </div>
  );
};

export default MyOrders;
