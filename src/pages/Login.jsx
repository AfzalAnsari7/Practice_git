import {useState} from "react"
import React from "react";
import "./Styles.css"
function Login() {
  const[email,setemail]=useState("")
  const[password,setpassword]=useState("")
 const handleSubmit=(e)=>{
  e.preventDefault();
  console.log("Login data:", { email, password });
 }

  return (
    <>
      <div className="Login-container">
        <h2>Login</h2>
        <div className="Login-form">
          <input onChange={(ev)=>setemail(ev.target.value)} type="email" value={email} placeholder="email..."></input>
          <input  onChange={(ev)=>setpassword(ev.target.value)} type="password" value={password} placeholder="password.."></input>
          <button onClick={handleSubmit}>Login</button>
        </div>
      </div>

    </>

  )

}
export default Login