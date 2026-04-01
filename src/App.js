import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
function App(){
  const[formData, setformData] = useState({
    name: "",
    destination: "lahore",
    vip: false

  });
  // handle change for all elements
  const handleChange = (e) => {
    const {name,value,type,checked} = e.target;
    setformData({
      ...formData,
      [name] : type === "checkbox" ? checked : value,
    });
  };
  return (
  <div className="container mt-5">
<div className="row">
 {/* form*/}
  <div className="col-md-6">
    <div className="card shadow p-4">
      <h3 className="mb-4">Daewoo Ticket Booking Express</h3>
      {/*passenger name*/}
      <div className="mb-3">
        <label className="form-label">Passenger Name</label>
        <input 
        type="text"
        name="name"
        placeholder="text here name"
        value={formData.name}
        onChange={handleChange}
        className="form-control"
        />
      </div>
      {/*destination name */}
      <div className="mb-3">
        <label className="form-label">destination</label>
        <select className="form-select"
        name="destination"
        value={formData.destination}
        onChange={handleChange}
        >
          <option>lahore</option>
          <option>karachi</option>
          <option>Islamabad</option>
        </select>
      </div>
      {/*check */}
      <div className="form-check mb-3">
        <input
      className="form-check-input"
      type="checkbox"
      name="vip"
      checked={formData.vip}
      onChange={handleChange}
     />
     <label className="form-check-label">Need VIP meal</label>
      </div>
      {/*button*/}
      <button 
       className="btn btn-primary w-100"
       disabled={formData.name === ""}
       >
        Confirm Booking
      </button>
    </div>

  </div>


  
  {/*live ticket bokking*/}
  <div className="col-md-6">
    <div className="card shadow  bg-light">
      <h4 className="text-center mb-3"> 🎫 Ticket Preview</h4>

      <div className="bg-white p-3">
        <p><strong>passenger:</strong> {formData.name || "...."}</p>
        <p><strong>Destination:</strong> {formData.destination}</p>
        <p>
          <strong>vip Meal:</strong> {" "}
          {formData.vip ? "yes🎎" : "No"}
        </p>
       <hr />
       <p className="text-success text-center">
        ✔ seat confirmed (preview)
       </p>
      </div>
    </div>
  </div>
  </div>
  </div>
  );
}
export default App;