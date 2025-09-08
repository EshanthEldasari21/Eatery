"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useSession, signOut as authSignOut } from "next-auth/react";
import { FiUser } from "react-icons/fi"; // import user icon
import "./Header.css";

const Header = () => {
  const { data: session } = useSession();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const signOut = () => {
    localStorage.removeItem("token");
    authSignOut({ callbackUrl: "/login" });
  };

  const userEmail = session?.user?.email || "Guest";

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="header">
      <h2>Eatery.</h2>
      <div className="options">
        <Link href="/" className="option"><p>Home</p></Link>
        <Link href="/category/breakfast" className="option"><p>Breakfast</p></Link>
        <Link href="/category/lunch" className="option"><p>Lunch</p></Link>
        <Link href="/category/snack" className="option"><p>Snack</p></Link>
        <Link href="/category/dinner" className="option"><p>Dinner</p></Link>
      </div>

      {session && (
        <div className="profile-dropdown-wrapper" ref={dropdownRef}>
          <div className="profile-icon" onClick={() => setDropdownOpen(!dropdownOpen)}>
            <FiUser size={28} style={{ cursor: "pointer" }} />
          </div>

          {dropdownOpen && (
            <div className="dropdown-menu">
              <p className="dropdown-email">{userEmail}</p>
              <Link href="/myOrders" className="dropdown-item">
                My Orders
              </Link>
              <button className="dropdown-item logout" onClick={signOut}>
                Sign Out
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Header;
