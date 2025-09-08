'use client';

import { redirect, useSearchParams } from 'next/navigation';
import { useState, useEffect } from 'react';
import BackArrow from '../components/BackArrow/BackArrow';
import AutoComplete from "./searchAutoComplete";
import { ToastContainer, toast } from 'react-toastify';
import { POST } from '../api/order/route';
import { useSession} from "next-auth/react";

const OrderPage: React.FC = () => {
    const searchParams = useSearchParams();
    const [count, setCount] = useState(1);
    const id = searchParams.get("id") || "";
    const name = searchParams.get("name") || "";
    const image = searchParams.get("image") || "";
    const restaurant = searchParams.get("restaurant") || "";
    const rating = searchParams.get("rating") || "";
    const category = searchParams.get("category") || "";
    const price = Number(searchParams.get("price")) || 0;

    const [isChecked, setIsChecked] = useState<string | null>(null);
    const [promoCode, setPromoCode] = useState("");
    const [discountedPrice, setDiscountedPrice] = useState<number>(price);
    const [showModal, setShowModal] = useState(false);
    const [showAddressModal, setShowAddressModal] = useState(false);
    const [searchAddress, setSearchAddress] = useState('');
    const [currentAddress, setCurrentAddress] = useState('');
    const [selectedAddress, setSelectedAddress] = useState('');
    const [order, setOrder] = useState([]);
    const [allOrders, setAllOrders] = useState ([]);
const {data:session} =  useSession();
const userID = session?.user?.id
    const increment = () => setCount(prev => prev + 1);
    const decrement = () => setCount(prev => (prev > 1 ? prev - 1 : 1));

    const handleChange = (option: string) => {
        setIsChecked(prev => (prev === option ? null : option));
    };

    const promoCodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setPromoCode(e.target.value);
    };

    const applyCode = () => {
        let finalPrice = price;

        if (promoCode === "eatery10") {
            finalPrice = price * 0.9;
        } else if (promoCode === "eatery20") {
            finalPrice = price * 0.8;
        }

        setDiscountedPrice(finalPrice);
        toast.success(
            <span>
                <strong>"{promoCode}"</strong> coupon code applied
            </span>
        );

    };

    const finalOrder = () => {
        
        if (!selectedAddress) {
              toast.warning("Please select the address", {
                position: "top-right",
                autoClose: 3000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
            });
            return;
        }

        if (!isChecked) {
            toast.warning("Please select the payment method", {
                position: "top-right",
                autoClose: 3000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
            });
            return;
        }
        


        const placeOrder = async()=>{
           const orderDetails  = {
            quantity : count,
            name : name,
            image: image,
            restaurant : restaurant,
            price : price,
            coupon : promoCode,
            address : selectedAddress,
            payment : isChecked,
            userid: userID
           }

            try {
                const fetchData = await fetch("/api/orderItem", {
                    method :"POST",
                    headers : {"Content-type" : "application/json"},
                    body : JSON.stringify(orderDetails)
                });
                const jsonData = await fetchData.json();
                console.log(jsonData);
            } catch (error) {
                console.error(error)
            }
        }
placeOrder();
        setShowModal(true);

    };

  

    const fetchCurrentLocation = async () => {
        if (!navigator.geolocation) return;
        navigator.geolocation.getCurrentPosition(async position => {
            const { latitude, longitude } = position.coords;
            const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`);
            const data = await res.json();
            if (data?.display_name) {
                setCurrentAddress(data.display_name);
            }
        });
    };

    const saveAddress = () => {
        setSelectedAddress(searchAddress || currentAddress);
        setShowAddressModal(false);
    };

    useEffect(() => {
        fetchCurrentLocation();
    }, []);

    return (
        <div style={{ padding: "10px" }}>
            <div className="orderPageHeader" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <BackArrow />
                <h1 style={{ color: "rgb(142, 27, 27)", textAlign: "center" }}>Order Summary</h1>
                <div style={{ width: "32px" }} />
            </div>

            <div className="containerOne" style={{ display: "flex", marginTop: "30px", justifyContent: "space-evenly" }}>
                <img src={image} alt={name} style={{ height: "55vh", borderRadius: "8px" }} />

                <div style={{ display: "flex", flexDirection: "column", marginTop: "-25px" }}>
                    <h2 style={{ fontSize: "1.8rem", color: "rgb(44, 44, 44)" }}>{name}</h2>

                    <p style={{ marginTop: "-10px", color: "#047857", fontWeight: "600", fontSize: "1.5rem" }}>
                        ₹{(discountedPrice * count).toFixed(2)}
                    </p>

                    <div style={{ display: "flex", alignItems: "center", gap: "20px", fontSize: "1.1rem", marginTop: "-20px" }}>
                        <p style={{ color: "#4B5563" }}>{restaurant}</p>
                        <p style={{ color: "#2563EB" }}>{category}</p>
                        <p style={{ color: "#FBBF24" }}>⭐ {rating}</p>
                    </div>

                    <div style={{ display: "flex", alignItems: "center", gap: "20px", marginTop: "10px" }}>
                        <button style={{ border: "none" }} onClick={decrement}>-</button>
                        {count}
                        <button style={{ border: "none" }} onClick={increment}>+</button>
                    </div>

                    <div className="applyCoupon" style={{ marginTop: "20px", display: "flex", gap: "10px" }}>
                        <input
                            type="text"
                            style={{ width: "80%", padding: "6px" }}
                            placeholder='Apply your coupon code here'
                            value={promoCode}
                            onChange={promoCodeChange}
                        />
                        <button style={{ border: "none" }} onClick={applyCode}>Apply</button>
                        <ToastContainer position="top-right"
                            autoClose={3000}
                            hideProgressBar={false}
                            newestOnTop={false}
                            closeOnClick
                            rtl={false}
                            pauseOnFocusLoss
                            draggable
                            pauseOnHover
                            theme="light"
                        />
                    </div>


                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', marginTop: '20px', gap: '8px' }}>
                        {selectedAddress && (
                            <div style={{ fontSize: '14px', color: '#333', width: "400px" }}>
                                📍 <strong style={{ fontSize: "12px", }}>{selectedAddress}</strong>
                            </div>
                        )}
                        <button
                            onClick={() => setShowAddressModal(true)}
                            style={{ marginLeft: "-10%", borderRadius: "6px", border: "none", cursor: "pointer", width: "35%", backgroundColor: "#cacaca07", color: "brown", fontWeight: "600" }}
                        >
                            + Address
                        </button>
                    </div>


                    <div className="paymentOptions" style={{ display: "flex", gap: "20px", fontSize: "14px", marginTop: "15px" }}>
                        <label style={{ display: "flex", gap: "5px", alignItems: "center" }}>
                            <input
                                type="checkbox"
                                name="cod"
                                checked={isChecked === "cod"}
                                onChange={() => handleChange("cod")}
                            />
                            <p>Cash on Delivery</p>
                        </label>

                        <label style={{ display: "flex", gap: "5px", alignItems: "center" }}>
                            <input
                                type="checkbox"
                                name="upi"
                                checked={isChecked === "upi"}
                                onChange={() => handleChange("upi")}
                            />
                            <p>UPI Payment</p>
                        </label>
                    </div>

                    <button
                        style={{ marginTop: "15px", border: "none", backgroundColor: "rgb(142, 27, 27)", color: "white", padding: "14px", borderRadius: "16px" }}
                        onClick={finalOrder}
                    >
                        Order now
                    </button>
                </div>
            </div>

            {showAddressModal && (
                <div style={{ position: "fixed", top: 0, left: 0, height: "100vh", width: "100vw", backgroundColor: "rgba(0,0,0,0.5)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 1000 }}>
                    <div style={{ backgroundColor: "white", padding: "20px", borderRadius: "12px", width: "400px", boxShadow: "0 0 10px rgba(0,0,0,0.3)" }}>
                        <h3 style={{ marginBottom: '10px' }}>Add Address</h3>
                        <AutoComplete onSelect={(val) => setSearchAddress(val)} />
                        <p style={{ fontSize: "12px" }}>Use Current Location</p>
                        <label style={{ display: 'flex', alignItems: "center", gap: '15px', marginBottom: '30px', fontSize: "14px" }}>
                            <input
                                type="radio"
                                checked={searchAddress === ''}
                                onChange={() => setSearchAddress('')}
                            />

                            <span style={{ fontSize: '11px', color: '#444' }}>{currentAddress}</span>

                        </label>
                        <div style={{ textAlign: 'right' }}>
                            <button onClick={saveAddress} style={{ padding: '8px 14px', backgroundColor: '#047857', color: 'white', border: 'none', borderRadius: '6px' }}>Save Address</button>
                        </div>
                    </div>
                </div>
            )}

            {showModal && (
                <div style={{
                    position: "fixed",
                    top: 0, left: 0,
                    height: "100vh", width: "100vw",
                    backgroundColor: "rgba(0,0,0,0.5)",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    zIndex: 1000
                }}>
                    <div style={{
                        backgroundColor: "#fff",
                        padding: "30px",
                        borderRadius: "16px",
                        width: "520px",
                        maxWidth: "90%",
                        height: "85vh",
                        boxShadow: "0 8px 24px rgba(0,0,0,0.2)",
                        fontFamily: "Segoe UI, sans-serif",

                    }}>
                        {/* Header */}
                        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
                            <span style={{
                                fontSize: "2rem",
                                color: "green",
                                backgroundColor: "#e6f9e8",
                                padding: "10px",
                                borderRadius: "50%"
                            }}>
                                ✔
                            </span>
                            <h2 style={{ color: "green", fontWeight: 600, fontSize: "1.6rem", margin: 0 }}>
                                Order Placed Successfully! 🎉
                            </h2>
                        </div>

                        <hr style={{ border: "none", borderTop: "1px solid #eee", margin: "20px 0" }} />

                        {/* Product Details */}
                        <div style={{ display: "flex", gap: "16px", alignItems: "center", marginBottom: "16px" }}>
                            <img
                                src={image}
                                alt={name}
                                style={{
                                    width: "100px", height: "100px",
                                    objectFit: "cover",
                                    borderRadius: "10px",
                                    border: "1px solid #ddd"
                                }}
                            />
                            <div>
                                <h3 style={{ marginBottom: "5px", fontSize: "1.1rem" }}>{name}</h3>
                                <p style={{ margin: 0 }}>{restaurant}</p>
                                <p style={{ margin: 0, fontSize: "14px", color: "#666" }}>{category} • ⭐ {rating}</p>
                            </div>
                        </div>

                        {/* Order Details */}
                        <div style={{ marginBottom: "20px", fontSize: "15px", color: "#333" }}>

                            <p>Quantity:<strong>{count}</strong></p>
                            <p>Payment Mode: <strong>{isChecked === "cod" ? "Cash on Delivery" : "UPI"}</strong></p>
                            {promoCode && <p>Coupon Applied: <strong>{promoCode}</strong></p>}


                            <p>Total Bill: <strong style={{ fontSize: "1.1rem" }}>₹{(discountedPrice * count).toFixed(2)}</strong></p>
                        </div>

                        {/* Delivery Address */}
                        {selectedAddress && (
                            <div style={{
                                backgroundColor: "#f9f9f9",
                                padding: "15px",
                                borderRadius: "10px",
                                border: "1px solid #ddd",
                                marginBottom: "20px",
                                height: "10vh"
                            }}>
                                <h4 style={{ marginBottom: "8px", fontSize: "1rem", color: "#444", marginTop: "-8px" }}>Delivery Address:</h4>
                                <p style={{ margin: 0, fontSize: "12px", color: "#555" }}>{selectedAddress}</p>
                            </div>
                        )}

                        {/* Close Button */}
                        <div style={{ textAlign: "right" }}>
                            <button
                                onClick={() => redirect("/")}
                                style={{
                                    padding: "10px 24px",
                                    backgroundColor: "rgb(142, 27, 27)",
                                    color: "white",
                                    border: "none",
                                    borderRadius: "8px",
                                    fontSize: "15px",
                                    cursor: "pointer"
                                }}
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}

        </div>
    );
};

export default OrderPage;
