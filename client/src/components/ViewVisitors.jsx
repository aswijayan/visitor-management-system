import { useState, useEffect } from "react";

function ViewVisitors({ setPage }) {
  const [visitors, setVisitors] = useState([]);
  const fetchVisitors = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/visitors");

        const data = await response.json();

        console.log(data);

        setVisitors(data);
      } catch (error) {
        console.error(error);
      }
    };
  useEffect(() => {
    

    fetchVisitors();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/visitors/${id}/status`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            status: status,
          }),
        },
      );

      const data = await response.json();

      alert(data.message);
    } catch (error) {
      console.error(error);
    }

    await fetchVisitors();
  };

  return (
    <div>
      <h2>View Visitors</h2>

      <table border="1">
        <thead>
          <tr>
            <th>ID</th>
            <th>Visitor Name</th>
            <th>Phone</th>
            <th>Purpose</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {visitors.map((visitor) => (
            <tr key={visitor.id}>
              <td>{visitor.id}</td>

              <td>{visitor.visitor_name}</td>

              <td>{visitor.phone}</td>

              <td>{visitor.purpose}</td>

              <td>{visitor.status}</td>

              <td>
                <button onClick={()=>{
                  updateStatus(visitor.id, "Approved")
                }}>Approve</button>
                <button onClick={()=>{
                  updateStatus(visitor.id, "Rejected")
                }}>Reject</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <br />

      <button onClick={() => setPage("dashboard")}>Back to Dashboard</button>
    </div>
  );
}

export default ViewVisitors;
