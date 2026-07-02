import { useState, useEffect } from "react";

function ViewVisitors({ setPage }) {
  const [visitors, setVisitors] = useState([]);
  const [search, setSearch] = useState("");

  const filteredVisitors = visitors.filter((visitor) =>
    visitor.visitor_name.toLowerCase().includes(search.toLowerCase()),
  );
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

  const deleteVisitor = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this visitor?",
    );

    if (!confirmDelete) {
      return;
    }

    try {
      const response = await fetch(`http://localhost:5000/api/visitors/${id}`, {
        method: "DELETE",
      });

      const data = await response.json();

      alert(data.message);

      await fetchVisitors();
    } catch (error) {
      console.error(error);
    }
  };
  return (
  <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black px-6 py-10">

    <div className="max-w-7xl mx-auto">

      <button
        onClick={() => setPage("dashboard")}
        className="bg-slate-800 hover:bg-slate-700 text-white px-5 py-2 rounded-lg transition mb-8"
      >
        ← Back to Dashboard
      </button>

      <div className="bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl p-8">

        {/* Heading */}

        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-6 mb-10">

          <div>

            <p className="uppercase tracking-[0.3em] text-red-500 text-sm font-semibold">
              Visitor Records
            </p>

            <h1 className="text-4xl font-bold text-white mt-2">
              View Visitors
            </h1>

            <p className="text-slate-400 mt-2">
              Manage visitor approvals and records.
            </p>

          </div>

          {/* Search */}

          <div className="w-full md:w-80">

            <input
              type="text"
              placeholder="Search Visitor..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="
                w-full
                bg-slate-800
                border
                border-slate-700
                rounded-xl
                px-4
                py-3
                text-white
                outline-none
                focus:border-red-500
              "
            />

          </div>

        </div>

        {/* Table */}

        <div className="overflow-x-auto">

          <table className="w-full">

            <thead>

              <tr className="border-b border-slate-700 text-slate-400">

                <th className="text-left py-4">ID</th>

                <th className="text-left py-4">Visitor</th>

                <th className="text-left py-4">Phone</th>

                <th className="text-left py-4">Purpose</th>

                <th className="text-left py-4">Status</th>

                <th className="text-center py-4">Actions</th>

              </tr>

            </thead>

            <tbody>

              {filteredVisitors.map((visitor) => (
                                <tr
                  key={visitor.id}
                  className="border-b border-slate-800 hover:bg-slate-800 transition"
                >

                  <td className="py-5 text-slate-300">
                    {visitor.id}
                  </td>

                  <td className="py-5 text-white font-semibold">
                    {visitor.visitor_name}
                  </td>

                  <td className="text-slate-300">
                    {visitor.phone}
                  </td>

                  <td className="text-slate-300">
                    {visitor.purpose}
                  </td>

                  <td>

                    <span
                      className={`px-3 py-1 rounded-full text-sm font-semibold
                      ${
                        visitor.status === "Approved"
                          ? "bg-green-500/20 text-green-400"
                          : visitor.status === "Rejected"
                          ? "bg-red-500/20 text-red-400"
                          : "bg-yellow-500/20 text-yellow-400"
                      }`}
                    >
                      {visitor.status}
                    </span>

                  </td>

                  <td>

                    <div className="flex gap-2 justify-center">

                      <button
                        onClick={() =>
                          updateStatus(visitor.id, "Approved")
                        }
                        className="bg-green-600 hover:bg-green-700 text-white px-3 py-2 rounded-lg transition"
                      >
                        Approve
                      </button>

                      <button
                        onClick={() =>
                          updateStatus(visitor.id, "Rejected")
                        }
                        className="bg-yellow-600 hover:bg-yellow-700 text-white px-3 py-2 rounded-lg transition"
                      >
                        Reject
                      </button>

                      <button
                        onClick={() =>
                          deleteVisitor(visitor.id)
                        }
                        className="bg-red-700 hover:bg-red-800 text-white px-3 py-2 rounded-lg transition"
                      >
                        Delete
                      </button>

                    </div>

                  </td>

                </tr>

              ))}

              {filteredVisitors.length === 0 && (

                <tr>

                  <td
                    colSpan="6"
                    className="text-center py-10 text-slate-400"
                  >

                    No Visitors Found

                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>

  </div>
);
}

export default ViewVisitors;

