'use client';

import { signIn } from "next-auth/react";
import { useState } from "react";
import { redirect, useRouter } from "next/navigation";
import { FaGoogle } from "react-icons/fa";
export default function RegisterPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [userName, setUserName] = useState("");
  const [error, setError] = useState("");

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();

    const res = await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password, username :userName }),
    });

    if (res.status === 201) {
      router.push("/login");
      console.log("details", email, userName )
    } else {
      const text = await res.text();
      setError(text);
    }
  };
  const handleGoogleLogin = () => {
    signIn("google", { callbackUrl: "/" });
  };
  return (
    <>
      <h1 style={{ color: "rgb(142, 27, 27)", marginLeft: "20px" }}>Eatery.</h1>
      <div
        className="registerPage"
        style={{
          border: "1px solid gray",
          width: "40%",
          margin: "0 auto",
          height: "86vh",
          marginTop:"-15px",
          borderRadius: "8px",
          boxShadow: "4px 8px 8px gray",
        }}
      >
        <form
          onSubmit={handleRegister}
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "20px",
            marginTop: "5px",
          }}
        >
          <h2 style={{ fontSize: "35px", color: "black" }}>Sign up</h2>
          {error && <p style={{ color: "red" }}>{error}</p>}
           <input
            type="text"
            placeholder="Enter your username"
            required
            onChange={(e) => setUserName(e.target.value)}
            style={{ width: "70%", height: "3vh", padding: "8px" }}
          />
          <input
            type="email"
            placeholder="Enter your email"
            required
            onChange={(e) => setEmail(e.target.value)}
            style={{ width: "70%", height: "3vh", padding: "8px" }}
          />
          <input
            type="password"
            placeholder="Password"
            required
            onChange={(e) => setPassword(e.target.value)}
            style={{ width: "70%", height: "3vh", padding: "8px" }}
          />
          <button
            type="submit"
            style={{
              width: "40%",
              height: "6vh",
              borderRadius: "4px",
              border: "none",
              color: "white",
              backgroundColor: "black",
            }}
          >
            Lets go
          </button>
        </form>
        <div className="bottom" style={{ display: "flex", flexDirection: "column", alignItems: "center", marginTop: "10px" }}>
          <div className="alreadyuser" style={{display:"flex",alignItems :"center", gap : "5px"}}>
          <p>Already existing user?</p><span style={{color: "rgb(142, 27, 27)" , cursor :"pointer"}} onClick={()=> redirect("/login")}>Sign in</span>
         </div>
          <div
            className="or"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px", 
              width: "80%", 
              margin: "10px auto",
            }}
          >
            <hr style={{ flex: 1 }} />
            <p style={{ margin: 0 }}>Or</p>
            <hr style={{ flex: 1 }} />
          </div>
         
          <button style={{ width: "35%", height: "6vh", borderRadius: "4px", border: "none", color: "white", backgroundColor: " black", marginTop: "10px", display: "flex", alignItems: " center", gap: "10px", justifyContent: "center" }} onClick={handleGoogleLogin}><FaGoogle />Continue with Google</button>
        </div>
      </div>
    </>
  );
}
