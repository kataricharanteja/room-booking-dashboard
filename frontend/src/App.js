import { useState } from "react";

import Login from "./Login";
import UserPanel from "./UserPanel";
import CalendarStatus from "./CalendarView";
import AdminDashboard from "./AdminDashboard";

function App(){

 const [admin,setAdmin] = useState(false);

 return(

  <div>

   <h1>Room Booking Dashboard</h1>

   <UserPanel/>

   <CalendarStatus/>

   {!admin ? (
    <Login setAdmin={setAdmin}/>
   ) : (
    <AdminDashboard/>
   )}

  </div>

 );

}

export default App;