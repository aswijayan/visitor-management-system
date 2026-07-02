import { Bell, Search } from "lucide-react";

function Topbar({ user }) {
  return (
    <div className="h-20 border-b border-slate-800 bg-slate-950 flex items-center justify-between px-10">

      <div>

        <h1 className="text-4xl font-bold text-white">
          Good Evening, {user?.name} 👋
        </h1>

        <p className="text-slate-400 mt-1">
          Welcome back to Visitor Management System
        </p>

      </div>

      <div className="flex items-center gap-5">

        <div className="relative">

          <Search
            className="absolute left-4 top-3 text-slate-500"
            size={18}
          />

          <input
            placeholder="Search..."
            className="
            bg-slate-900
            border
            border-slate-700
            rounded-xl
            pl-12
            pr-4
            py-3
            text-white
            outline-none
            w-72
          "
          />

        </div>

        <button className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-700 flex justify-center items-center">

          <Bell className="text-white"/>

        </button>

      </div>

    </div>
  );
}

export default Topbar;