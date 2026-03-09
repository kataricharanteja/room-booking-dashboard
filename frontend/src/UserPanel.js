import { useState } from "react";

function UserPanel(){

 const [name,setName] = useState("");
 const [date,setDate] = useState("");

 const [available,setAvailable] = useState(null);
 const [booked,setBooked] = useState(null);

 const checkAvailability = async ()=>{

  const res = await fetch(
   `http://localhost:5000/api/availability/${date}`
  );

  const data = await res.json();

  setAvailable(data.available);
  setBooked(data.booked);

 };

 const bookRoom = async ()=>{

  const res = await fetch(
   "http://localhost:5000/api/book",
   {
    method:"POST",
    headers:{
     "Content-Type":"application/json"
    },
    body:JSON.stringify({
     name,
     date
    })
   }
  );

  const data = await res.json();

  alert(data.message);

 };

 return(

  <div>

   <h2>User Booking</h2>

   <input
    placeholder="Name"
    onChange={e=>setName(e.target.value)}
   />

   <input
    type="date"
    onChange={e=>setDate(e.target.value)}
   />

   <button onClick={checkAvailability}>
    Check Availability
   </button>

   {available!==null && (

    <div>

     <p>Booked Rooms: {booked}</p>
     <p>Available Rooms: {available}</p>

     <button onClick={bookRoom}>
      Book Room
     </button>

    </div>

   )}

  </div>

 )

}

export default UserPanel;