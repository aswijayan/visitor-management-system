
import axios from "axios";
import Navbar from "../components/Navbar";
import StatCard from "../components/StatCard";
import QuickActionCard from "../components/QuickActionCard";
import RecentVisitorsTable from "../components/RecentVisitorsTable";

import { useEffect, useState } from "react";


import { Users, Clock3, CircleCheckBig, CircleX, UserPlus } from "lucide-react";

function Dashboard({ user, setUser, setPage }) {
  const [visitors, setVisitors] = useState([]);
  const handleLogout = () => {
    setUser(null);
    setPage("login");
  };

  useEffect(() => {
    fetchVisitors();
  }, []);

  const fetchVisitors = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/visitors");

      setVisitors(response.data);
    } catch (err) {
      console.log(err);
    }
  };

  const totalVisitors = visitors.length;

  const pendingVisitors = visitors.filter(
    (visitor) => visitor.status === "Pending",
  ).length;

  const approvedVisitors = visitors.filter(
    (visitor) => visitor.status === "Approved",
  ).length;

  const rejectedVisitors = visitors.filter(
    (visitor) => visitor.status === "Rejected",
  ).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black">
      <Navbar user={user} handleLogout={handleLogout} />

      <div className="max-w-7xl mx-auto px-6 py-10">
        {/* Heading */}

        <div className="mb-12">
          <p className="uppercase tracking-[0.3em] text-red-500 text-sm font-semibold">
            Enterprise Dashboard
          </p>

          <h1 className="text-5xl font-bold text-white mt-2">
            Good Evening, {user?.name} 
          </h1>

          <p className="text-slate-400 text-lg mt-3">
            Manage visitors and approvals from one place.
          </p>
        </div>

        {/* Statistics */}

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
          <StatCard
            title="Total Visitors"
            value={totalVisitors}
            subtitle="Overall visitors"
            icon={Users}
            iconBg="bg-blue-600"
          />

          <StatCard
            title="Pending"
            value={pendingVisitors}
            subtitle="Awaiting approval"
            valueColor="text-yellow-400"
            icon={Clock3}
            iconBg="bg-yellow-600"
          />

          <StatCard
            title="Approved"
            value={approvedVisitors}
            subtitle="Successfully approved"
            valueColor="text-green-400"
            icon={CircleCheckBig}
            iconBg="bg-green-600"
          />

          <StatCard
            title="Rejected"
            value={rejectedVisitors}
            subtitle="Access denied"
            valueColor="text-red-400"
            icon={CircleX}
            iconBg="bg-red-600"
          />
        </div>

        {/* Quick Actions */}

        <div className="mt-12">
          <h2 className="text-2xl font-bold text-white mb-6">Quick Actions</h2>

          <div className="grid md:grid-cols-2 gap-6">
            <QuickActionCard
              title="Add Visitor"
              description="Register a new visitor entering the organization."
              icon={UserPlus}
              color="bg-gradient-to-br from-red-700 to-red-900"
              onClick={() => setPage("addVisitor")}
            />

            <QuickActionCard
              title="View Visitors"
              description="Manage visitor records and approvals."
              icon={Users}
              color="bg-gradient-to-br from-slate-700 to-slate-900"
              onClick={() => setPage("viewVisitors")}
            />
          </div>
        </div>

        {/* Recent Visitors */}

        <RecentVisitorsTable visitors={visitors}/>
      </div>
    </div>
  );
}

export default Dashboard;
