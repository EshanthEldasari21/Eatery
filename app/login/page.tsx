'use client';

import { signIn } from "next-auth/react";
import { useState } from "react";
import { FaGoogle } from "react-icons/fa";
import { redirect, useRouter } from "next/navigation";
export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    const res = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    if (res?.ok) {
      router.push("/");
    } else {
      setError("Invalid email or password");
    }
  };

  const handleGoogleLogin = () => {
    signIn("google", { callbackUrl: "/" });
  };

  return (
    <>
      <h1 style={{ color: "rgb(142, 27, 27)", marginLeft: "20px" }}>Eatery.</h1>
      <div className="loginPage" style={{ border: "1px solid rgba(209, 209, 209, 1)", width: "40%", margin: "0 auto", height: "83vh", marginTop: "20px", borderRadius: "8px", boxShadow: "4px 8px 8px rgba(128, 128, 128, 0.26)" }}>

        <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "20px", marginTop: "15px" }} >
          <h2 style={{ fontSize: "35px", color :"black" }}>Sign In</h2>
          {error && <p style={{ color: "red" }}>{error}</p>}
          <input
            type="email"
            placeholder="Enter your email"
            required
            onChange={(e) => setEmail(e.target.value)}
            style={{ width: "70%", height: "5vh", padding: "8px", border :"1px solid rgba(209, 209, 209, 1)" }}
          />
          <input
            type="password"
            placeholder="Password"
            required
            onChange={(e) => setPassword(e.target.value)}
            style={{ width: "70%", height: "5vh", padding: "8px", border :"1px solid rgba(209, 209, 209, 1)"}}
          />
          <button type="submit" style={{ width: "40%", height: "6vh", borderRadius: "4px", border: "none", color: "white", backgroundColor: "black" }}>Sign In</button>
        </form>
        <div className="bottom" style={{ display: "flex", flexDirection: "column", alignItems: "center", marginTop: "10px" }}>
          <div className="alreadyuser" style={{ display: "flex", alignItems: "center", gap: "5px" }}>
            <p>New to Eatery?</p><span style={{ color: "rgb(142, 27, 27)", cursor: "pointer" }} onClick={() => redirect("/register")}>Sign up</span>
          </div>
          <div
            className="or"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px", // spacing between lines and text
              width: "80%", // optional width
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
