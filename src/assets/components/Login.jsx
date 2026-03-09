import { useState } from "react"

export default function Login({setLoggedIn}) {

  const [email,setEmail] = useState("")
  const [password,setPassword] = useState("")

  const handleLogin = () => {

    if(email === "admin@csbs.com" && password === "1234"){
      setLoggedIn(true)
    }else{
      alert("Invalid Email or Password")
    }

  }

  return (
    <div className="login-page">

      <div className="login-card">

        <h2>CSBS Student Portal</h2>
        <p>Admin Login</p>

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
        />

        <button onClick={handleLogin}>Login</button>

      </div>

    </div>
  )
}