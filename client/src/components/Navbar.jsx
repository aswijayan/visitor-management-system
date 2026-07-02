import { Bell, LogOut, ShieldCheck } from "lucide-react";

function Navbar({ user, handleLogout }) {
  return (
    <nav className="sticky top-0 z-50 bg-slate-900/80 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto h-20 px-6 flex justify-between items-center">

        <div className="flex items-center gap-4">

          <div className="w-12 h-12 rounded-2xl bg-red-700 flex items-center justify-center">
            <ShieldCheck className="text-white" size={24}/>
          </div>

          <div>

            <h1 className="text-2xl font-bold text-white">
              Visitor Management
            </h1>

            <p className="text-slate-400 text-sm">
              Enterprise Access Control
            </p>

          </div>

        </div>

        <div className="flex items-center gap-5">

          <button
            className="w-11 h-11 rounded-xl bg-slate-800 hover:bg-slate-700 transition flex items-center justify-center"
          >
            <Bell className="text-white" size={20}/>
          </button>

          <div className="flex items-center gap-3 bg-slate-800 px-4 py-2 rounded-xl">

            <div className="w-10 h-10 rounded-full bg-red-700 flex items-center justify-center text-white font-bold">

              {user?.name?.charAt(0)}

            </div>

            <div>

              <h3 className="text-white font-semibold">

                {user?.name}

              </h3>

              <p className="text-slate-400 text-xs">

                Receptionist

              </p>

            </div>

          </div>

          <button
            onClick={handleLogout}
            className="bg-red-700 hover:bg-red-800 px-4 py-3 rounded-xl transition"
          >
            <LogOut className="text-white"/>
          </button>

        </div>

      </div>
    </nav>
  );
}

export default Navbar;