import { useState } from "react";

function CalendarStatus(){

 const [date,setDate] = useState("");
 const [rooms,setRooms] = useState(null);

 const check = async ()=>{

  const res = await fetch(
   `http://localhost:5000/api/availability/${date}`
  );

  const data = await res.json();

  setRooms(data.available);

 };

 const getColor = ()=>{

  if(rooms===0) return "red";
  if(rooms<=2) return "orange";
  if(rooms<=4) return "yellow";

  return "green";

 };

 return(

  <div>

   <h2>Calendar Status</h2>

   <input
    type="date"
    onChange={e=>setDate(e.target.value)}
   />

   <button onClick={check}>Check</button>

   {rooms!==null && (

    <div style={{
     width:"150px",
     height:"150px",
     background:getColor(),
     display:"flex",
     alignItems:"center",
     justifyContent:"center",
     marginTop:"10px"
    }}>

     {rooms} rooms left

    </div>

   )}

  </div>

 )

}

export default CalendarStatus;