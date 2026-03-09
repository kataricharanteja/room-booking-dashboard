import { useState, useEffect } from "react";

function AdminDashboard(){

 const [bookings,setBookings] = useState([]);

 useEffect(()=>{

  fetch("http://localhost:5000/api/bookings")
  .then(res=>res.json())
  .then(data=>setBookings(data));

 },[]);

 return(

  <div>

   <h2>Admin Dashboard</h2>

   <h3>Total Bookings: {bookings.length}</h3>

   <table border="1">

    <thead>
     <tr>
      <th>Name</th>
      <th>Date</th>
     </tr>
    </thead>

    <tbody>

     {bookings.map((b,i)=>(
      <tr key={i}>
       <td>{b.name}</td>
       <td>{b.date}</td>
      </tr>
     ))}

    </tbody>

   </table>

  </div>

 )

}

export default AdminDashboard;