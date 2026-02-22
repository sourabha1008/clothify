
import { useState } from "react";
import { useNavigate } from "react-router-dom";


function Otpform({ email, buttup, time }) {

  let [otp, setuserotp] = useState();
  const navigate = useNavigate();

  let varifyingdata = async (userotp) => {

    userotp.preventDefault()

    let usersdata = {
      userotp: otp,
      useremail: email

    }

    let response = await fetch('http://localhost:5000/Verify', {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(usersdata)
    });
    let result = await response.json();
    if (response.status == 400) {

      alert(result.message)
    }
    else {

      if (response.status == 200) {
        navigate('/Signup')
        alert(result.message)
      }
    }
  }
  //console.log(userotp)
  const cont = {
    height: '300px',
    width: '500px',
    background: '',
    margin: '10px',
    radius: '20px'

  }
  const info = {
    marginLeft: '20px'

  }
  const head = {
    textAlign: 'center',
    margin: '50px'

  }

  return (
    <>
      <div style={cont}>
        <div style={head}>ENTER VALID OTP</div>
        <br></br>
        <div style={info}>
          <form onSubmit={varifyingdata}>
            <input onChange={(u) => { setuserotp(u.target.value) }} style={{ height: '40px' }} type="text"></input><br></br>
            <input className="" type="submit" />
            <button disabled={buttup} className="btn btn-primary">rename </button>
            <button disabled={buttup} className="btn btn-danger">Edit</button><br></br>
            <lable>{time}</lable>

          </form>


        </div>

      </div>
    </>
  );
}

export default Otpform;
