import { useState } from "react";

function AddVisitor({ setPage }) {
  const [visitorData, setVisitorData] = useState({
    visitor_name: "",
    phone: "",
    email: "",
    company: "",
    purpose: "",
    person_to_meet: "",
    visit_date: "",
    check_in_time: "",
  });

  const handleChange = (e) => {
    setVisitorData({
      ...visitorData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/api/visitors/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(visitorData),
      });

      const data = await response.json();

      alert(data.message);

      if (response.ok) {
        setVisitorData({
          visitor_name: "",
          phone: "",
          email: "",
          company: "",
          purpose: "",
          person_to_meet: "",
          visit_date: "",
          check_in_time: "",
        });
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>
      <h2>Add Visitor</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Visitor Name</label>
          <br />

          <input
            type="text"
            name="visitor_name"
            value={visitorData.visitor_name}
            onChange={handleChange}
          />
        </div>

        <div>
          <label>Phone</label>
          <br />

          <input
            type="text"
            name="phone"
            value={visitorData.phone}
            onChange={handleChange}
          />
        </div>

        <div>
          <label>Email</label>
          <br />

          <input
            type="email"
            name="email"
            value={visitorData.email}
            onChange={handleChange}
          />
        </div>
        <div>
          <label>Company</label>
          <br />

          <input
            type="text"
            name="company"
            value={visitorData.company}
            onChange={handleChange}
          />
        </div>
        <div>
          <label>Purpose</label>
          <br />

          <input
            type="text"
            name="purpose"
            value={visitorData.purpose}
            onChange={handleChange}
          />
        </div>
        <div>
          <label>Person To Meet</label>
          <br />

          <input
            type="text"
            name="person_to_meet"
            value={visitorData.person_to_meet}
            onChange={handleChange}
          />
        </div>
        <div>
          <label>Visit Date</label>
          <br />

          <input
            type="date"
            name="visit_date"
            value={visitorData.visit_date}
            onChange={handleChange}
          />
        </div>
        <div>
          <label>Check-In Time</label>
          <br />

          <input
            type="time"
            name="check_in_time"
            value={visitorData.check_in_time}
            onChange={handleChange}
          />
        </div>
        <div>
          <button type="submit">Add Visitor</button>
        </div>
      </form>

      <br />

      <button type="button" onClick={() => setPage("dashboard")}>
        Back to Dashboard
      </button>
    </div>
  );
}

export default AddVisitor;
