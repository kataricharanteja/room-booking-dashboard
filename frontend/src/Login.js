import { useState } from "react";

function Login({setAdmin}){

 const [username,setUsername] = useState("");
 const [password,setPassword] = useState("");

 const login = ()=>{

  if(username==="admin" && password==="admin123"){
   setAdmin(true);
  }else{
   alert("Invalid credentials");
  }

 };

 return(

  <div>

   <h2>Admin Login</h2>

   <input
    placeholder="Username"
    onChange={e=>setUsername(e.target.value)}
   />

   <input
    type="password"
    placeholder="Password"
    onChange={e=>setPassword(e.target.value)}
   />

   <button onClick={login}>Login</button>

  </div>

 )

}

export default Login;