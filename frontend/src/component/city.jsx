import React, { useEffect, useState } from "react";
import { display } from "../config/config1.js";

function City({ cyid }) {
  let [city, setCity] = useState([]);
  let [filtered, setfiltered] = useState([]);
  let [valuecity, setvalueCity] = useState("");
  let getdata = async () => {
    let data = await display();
    setCity(data);
  };
  useEffect(() => {
    getdata();
  }, []);
  let textdata = (e) => {
    let value = e.target.value;
    setvalueCity(value);
    let data1 = value ? city.filter((da) => da.cityname.toLowerCase().startsWith(value.toLowerCase())) : [];
    setfiltered(data1);
  };

  let namecity = (e) => {
    setvalueCity(e.cityname);
    cyid(e.cityid)
    setfiltered([]);
    console.log(e);
  };

  // --- Styling --- 
  const inputStyle = {
    width: "90%",
    padding: "5px",
    fontSize: "22px",
    borderRadius: "5px",
    border: "2px solid #ccc",
    marginBottom: "5px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  };

  const listStyle = {
    listStyle: "none",
    padding: "0",
    margin: "0",
    border: "1px solid #ddd",
    borderRadius: "10px",
    maxHeight: "200px",
    overflowY: "auto",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    background: "white",
  };

  const itemStyle = {

    fontSize: "20px",
    cursor: "pointer",
    borderBottom: "1px solid #eee",
  };

  return (
    <div style={{ width: "450px", marginRight: "100vh auto", textAlign: "center" }}>
      <input
        type="text"
        placeholder="🔍 Search city..."
        value={valuecity}
        name="cityid"
        onChange={textdata}
        style={inputStyle}
      />

      {filtered.length > 0 && (
        <ul style={listStyle}>
          {filtered.map((data, idx) => (
            <li
              key={idx}
              style={itemStyle}
              onClick={() => namecity(data)}
              onMouseOver={(e) => (e.target.style.background = "rgba(171, 171, 172, 0.2)")}
              onMouseOut={(e) => (e.target.style.background = "transparent")}
            >
              {data.cityname}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default City
