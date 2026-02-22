import React from 'react'
import { useState } from 'react';
import { useNavigate } from "react-router-dom";
function REG() {
let [reg,setreg]=useState({name:'',email:'',password:'',gender:'',city:''})
let Navigate=useNavigate();
  let handleChange=(e)=>{
 let{value,name}=e.target
   setreg(pre=>({...pre,[name]:value}))
  }
let registarion=async(e)=>{
    e.preventDefault();

    let response = await fetch("http://localhost:4000/Registraion", {
      method: "POST",   
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(reg),
    });

}


return (
  <div
    style={{
      width: "450px",
      
      margin: "60px auto",
      padding: "30px",
      borderRadius: "15px",
      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
      backgroundColor: "#ffffff",
      fontFamily: "Poppins, sans-serif",
    }}
  >
    <h2
      style={{
        textAlign: "center",
        marginBottom: "25px",
        color: "#333",
        letterSpacing: "1px",
      }}
    >
      Registration Form
    </h2>

    <form onSubmit={registarion}>
      <label style={{ display: "block", fontWeight: "600", marginBottom: "5px" }}>
        Name
      </label>
      <input
        type="text"
        name="name"
        onChange={handleChange}
        required
        style={{
          width: "100%",
          padding: "10px",
          marginBottom: "15px",
          border: "1px solid #ccc",
          borderRadius: "8px",
          fontSize: "14px",
        }}
      />

      <label style={{ display: "block", fontWeight: "600", marginBottom: "5px" }}>
        Email
      </label>
      <input
        type="email"
        name="email"
        onChange={handleChange}
        required
        style={{
          width: "100%",
          padding: "10px",
          marginBottom: "15px",
          border: "1px solid #ccc",
          borderRadius: "8px",
          fontSize: "14px",
        }}
      />

      <label style={{ display: "block", fontWeight: "600", marginBottom: "5px" }}>
        Password
      </label>
      <input
        type="password"
        name="password"
        onChange={handleChange}
        required
        style={{
          width: "100%",
          padding: "10px",
          marginBottom: "15px",
          border: "1px solid #ccc",
          borderRadius: "8px",
          fontSize: "14px",
        }}
      />

      <label style={{ display: "block", fontWeight: "600", marginBottom: "5px" }}>
        Gender
      </label>
      <select
        name="gender"
        onChange={handleChange}
        required
        style={{
          width: "100%",
          padding: "10px",
          marginBottom: "15px",
          border: "1px solid #ccc",
          borderRadius: "8px",
          fontSize: "14px",
          backgroundColor: "#fff",
        }}
      >
        <option value="">Select</option>
        <option value="Male">Male</option>
        <option value="Female">Female</option>
      </select>

      <label style={{ display: "block", fontWeight: "600", marginBottom: "5px" }}>
        City
      </label>
      <input
        type="text"
        name="city"
        onChange={handleChange}
        required
        style={{
          width: "100%",
          padding: "10px",
          marginBottom: "20px",
          border: "1px solid #ccc",
          borderRadius: "8px",
          fontSize: "14px",
        }}
      />

      <button
        type="submit"
        style={{
          width: "100%",
          padding: "10px",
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
        Register
      </button>
         <p
          style={{
            textAlign: "center",
            marginTop: "20px",
            fontSize: "14px",
            color: "#666",
          }}
        >
          Already have an account?{" "}
          <span
            style={{
              color: "#4a90e2",
              cursor: "pointer",
              fontWeight: "600",
            }}
            onClick={() => Navigate("/SignIn")}
          >
            Login
          </span>
        </p>
    </form>
  </div>
);
}
export default REG