
import React, { useState } from "react";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function SignIn() {
  const navigate = useNavigate();


  const [sign, setsignup] = useState({
    signemail: "",
    signpassword: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setsignup((pre) => ({ ...pre, [name]: value }));
  };

  const signup = async (e) => {
    e.preventDefault();


    const response = await fetch("http://localhost:4000/signIn", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(sign),
    });
    let result = await response.json()
    if (response.status === 200) {
      alert(result.message)
      console.log("tokennnnnnn", result.token)
      localStorage.setItem("token", result.token)}
    
    
   

    else {
      alert(result.message)
    }


  }
  return (
    <div
      style={{
        width: "400px",
        margin: "80px auto",
        padding: "35px",
        borderRadius: "15px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        backgroundColor: "#ffffff",
        fontFamily: "Poppins, sans-serif",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          marginBottom: "30px",
          color: "#333",
          letterSpacing: "1px",
        }}
      >
        Sign Up
      </h2>

      <form onSubmit={signup}>
        <label
          style={{
            display: "block",
            fontWeight: "600",
            marginBottom: "5px",
            color: "#444",
          }}
        >
          Email
        </label>
        <input
          type="email"
          name="signemail"
          onChange={handleChange}
          required
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "20px",
            border: "1px solid #ccc",
            borderRadius: "8px",
            fontSize: "14px",
            outline: "none",
            transition: "border 0.3s ease",
          }}
          onFocus={(e) => (e.target.style.border = "1px solid #4a90e2")}
          onBlur={(e) => (e.target.style.border = "1px solid #ccc")}
        />

        <label
          style={{
            display: "block",
            fontWeight: "600",
            marginBottom: "5px",
            color: "#444",
          }}
        >
          Password
        </label>
        <input
          type="password"
          name="signpassword"
          onChange={handleChange}
          required
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "25px",
            border: "1px solid #ccc",
            borderRadius: "8px",
            fontSize: "14px",
            outline: "none",
            transition: "border 0.3s ease",
          }}
          onFocus={(e) => (e.target.style.border = "1px solid #4a90e2")}
          onBlur={(e) => (e.target.style.border = "1px solid #ccc")}
        />

        <button
          type="submit"
          style={{
            width: "100%",
            padding: "12px",
            backgroundColor: "#4a90e2",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            fontSize: "16px",
            fontWeight: "600",
            cursor: "pointer",
            transition: "background-color 0.3s ease",
          }}
          onMouseOver={(e) => (e.target.style.backgroundColor = "#357ABD")}
          onMouseOut={(e) => (e.target.style.backgroundColor = "#4a90e2")}
        >
          Sign Up
        </button>

     
      </form>
    </div>
  );
}

export default SignIn;
