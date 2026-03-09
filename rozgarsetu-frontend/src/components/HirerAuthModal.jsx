import { useState } from "react";

export default function HirerAuthModal({ onClose }) {

  const [mode,setMode] = useState("choice");

  const [form,setForm] = useState({
    fullname:"",
    email:"",
    password:"",
    phoneNumber:"",
    address:"",
    city:"",
    pincode:""
  });

  const [loading,setLoading] = useState(false);
  const [error,setError] = useState("");


  /* ================= LOGIN ================= */

const login = async () => {

  try {

    const res = await fetch(
      "http://localhost:5000/api/consumers/login",
      {
        method:"POST",
        headers:{
          "Content-Type":"application/json"
        },
        body: JSON.stringify({
          email:form.email,
          password:form.password
        })
      }
    );

    const data = await res.json();

    if(!res.ok){
      alert(data.message);
      return;
    }

    localStorage.setItem("consumerId",data._id);

    alert("Login successful!");

    onClose();

  } catch(err){

    console.error(err);
    alert("Server error");

  }

};


  /* ================= REGISTER ================= */

const register = async () => {

  try {

    const res = await fetch(
      "http://localhost:5000/api/consumers/register",
      {
        method:"POST",
        headers:{
          "Content-Type":"application/json"
        },
        body: JSON.stringify({
          fullname:form.fullname,
          email:form.email,
          password:form.password,
          phoneNumber:form.phoneNumber,
          address:form.address,
          city:form.city,
          pincode:form.pincode
        })
      }
    );

    const data = await res.json();

    if(!res.ok){
      alert(data.message || "Registration failed");
      return;
    }

    localStorage.setItem("consumerId",data._id);

    alert("Account created!");

    onClose();

  } catch(err){

    console.error(err);
    alert("Server error");

  }

};


  return (

    <div className="modal-overlay">

      <div className="modal-box">

        {mode==="choice" && (
          <>
          <h3>Do you have an account?</h3>

          <button onClick={()=>setMode("login")}>
            Yes, Login
          </button>

          <button onClick={()=>setMode("register")}>
            No, Create Account
          </button>
          </>
        )}


        {mode==="login" && (
          <>

          <h3>Login</h3>

          <input
            placeholder="Email"
            onChange={(e)=>setForm({...form,email:e.target.value})}
          />

          <input
            placeholder="Password"
            type="password"
            onChange={(e)=>setForm({...form,password:e.target.value})}
          />

          {error && <p style={{color:"red"}}>{error}</p>}

          <button disabled={loading} onClick={login}>
            {loading ? "Logging in..." : "Login"}
          </button>

          </>
        )}


        {mode==="register" && (
          <>

          <h3>Create Account</h3>

          <input
            placeholder="Full Name"
            onChange={(e)=>setForm({...form,fullname:e.target.value})}
          />

          <input
            placeholder="Email"
            onChange={(e)=>setForm({...form,email:e.target.value})}
          />

          <input
            placeholder="Password"
            type="password"
            onChange={(e)=>setForm({...form,password:e.target.value})}
          />

          <input
            placeholder="Phone"
            onChange={(e)=>setForm({...form,phoneNumber:e.target.value})}
          />

          {error && <p style={{color:"red"}}>{error}</p>}

          <button disabled={loading} onClick={register}>
            {loading ? "Creating..." : "Register"}
          </button>

          </>
        )}

      </div>

    </div>

  );

}