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
      const response = await fetch(
        "http://localhost:5000/api/visitors/add",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(visitorData),
        }
      );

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
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black px-6 py-10">

      <div className="max-w-5xl mx-auto">

        <button
          onClick={() => setPage("dashboard")}
          className="mb-8 bg-slate-800 hover:bg-slate-700 text-white px-5 py-2 rounded-lg transition"
        >
          ← Back to Dashboard
        </button>

        <div className="bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl p-10">

          <div className="mb-10">

            <p className="uppercase tracking-[0.3em] text-red-500 text-sm font-semibold">
              Visitor Registration
            </p>

            <h1 className="text-4xl font-bold text-white mt-3">
              Add New Visitor
            </h1>

            <p className="text-slate-400 mt-3">
              Fill in the visitor details to register them in the system.
            </p>

          </div>

          <form onSubmit={handleSubmit}>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

              {/* Visitor Name */}

              <div>

                <label className="block text-slate-300 mb-2">
                  Visitor Name
                </label>

                <input
                  type="text"
                  name="visitor_name"
                  value={visitorData.visitor_name}
                  onChange={handleChange}
                  placeholder="Enter visitor name"
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white outline-none focus:border-red-500 transition"
                />

              </div>

              {/* Phone */}

              <div>

                <label className="block text-slate-300 mb-2">
                  Phone Number
                </label>

                <input
                  type="text"
                  name="phone"
                  value={visitorData.phone}
                  onChange={handleChange}
                  placeholder="9876543210"
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white outline-none focus:border-red-500 transition"
                />

              </div>

              {/* Email */}

              <div>

                <label className="block text-slate-300 mb-2">
                  Email
                </label>

                <input
                  type="email"
                  name="email"
                  value={visitorData.email}
                  onChange={handleChange}
                  placeholder="visitor@email.com"
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white outline-none focus:border-red-500 transition"
                />

              </div>

              {/* Company */}

              <div>

                <label className="block text-slate-300 mb-2">
                  Company
                </label>

                <input
                  type="text"
                  name="company"
                  value={visitorData.company}
                  onChange={handleChange}
                  placeholder="ABC Pvt Ltd"
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white outline-none focus:border-red-500 transition"
                />

              </div>

                            {/* Purpose */}

              <div>

                <label className="block text-slate-300 mb-2">
                  Purpose
                </label>

                <input
                  type="text"
                  name="purpose"
                  value={visitorData.purpose}
                  onChange={handleChange}
                  placeholder="Meeting / Interview"
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white outline-none focus:border-red-500 transition"
                />

              </div>

              {/* Person To Meet */}

              <div>

                <label className="block text-slate-300 mb-2">
                  Person To Meet
                </label>

                <input
                  type="text"
                  name="person_to_meet"
                  value={visitorData.person_to_meet}
                  onChange={handleChange}
                  placeholder="Employee Name"
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white outline-none focus:border-red-500 transition"
                />

              </div>

              {/* Visit Date */}

              <div>

                <label className="block text-slate-300 mb-2">
                  Visit Date
                </label>

                <input
                  type="date"
                  name="visit_date"
                  value={visitorData.visit_date}
                  onChange={handleChange}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white outline-none focus:border-red-500 transition"
                />

              </div>

              {/* Check In Time */}

              <div>

                <label className="block text-slate-300 mb-2">
                  Check In Time
                </label>

                <input
                  type="time"
                  name="check_in_time"
                  value={visitorData.check_in_time}
                  onChange={handleChange}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white outline-none focus:border-red-500 transition"
                />

              </div>

            </div>

            <div className="flex justify-end mt-10">

              <button
                type="submit"
                className="
                  bg-red-700
                  hover:bg-red-800
                  text-white
                  px-8
                  py-3
                  rounded-xl
                  font-semibold
                  transition
                  duration-300
                  hover:scale-105
                "
              >
                Register Visitor
              </button>

            </div>

          </form>

        </div>

      </div>

    </div>
  );
}

export default AddVisitor;