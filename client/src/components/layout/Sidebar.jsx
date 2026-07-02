import {
  LayoutDashboard,
  UserPlus,
  Users,
  FileBarChart2,
  Settings,
  LogOut,
  ShieldCheck,
} from "lucide-react";

function Sidebar({ setPage, handleLogout, currentPage }) {
  const menu = [
    {
      title: "Dashboard",
      icon: LayoutDashboard,
      page: "dashboard",
    },
    {
      title: "Add Visitor",
      icon: UserPlus,
      page: "addVisitor",
    },
    {
      title: "Visitors",
      icon: Users,
      page: "viewVisitors",
    },
    {
      title: "Reports",
      icon: FileBarChart2,
      page: "reports",
    },
    {
      title: "Settings",
      icon: Settings,
      page: "settings",
    },
  ];

  return (
    <aside className="w-72 min-h-screen bg-slate-900 border-r border-slate-800 flex flex-col">

      <div className="p-8">

        <div className="flex items-center gap-4">

          <div className="w-12 h-12 rounded-2xl bg-red-700 flex justify-center items-center">

            <ShieldCheck className="text-white"/>

          </div>

          <div>

            <h1 className="text-xl font-bold text-white">

              Visitor Management

            </h1>

            <p className="text-slate-400 text-sm">

              Enterprise

            </p>

          </div>

        </div>

      </div>

      <div className="flex-1 px-5">

        {menu.map((item) => {

          const Icon = item.icon;

          return (

            <button
              key={item.title}
              onClick={() => setPage(item.page)}
              className={`
                w-full
                flex
                items-center
                gap-4
                px-5
                py-4
                rounded-2xl
                mb-3
                transition

                ${
                  currentPage === item.page
                    ? "bg-red-700 text-white"
                    : "text-slate-400 hover:bg-slate-800 hover:text-white"
                }
              `}
            >

              <Icon size={22}/>

              {item.title}

            </button>

          );

        })}

      </div>

      <div className="p-5">

        <button
          onClick={handleLogout}
          className="
            w-full
            flex
            items-center
            gap-4
            px-5
            py-4
            rounded-2xl
            bg-slate-800
            hover:bg-red-700
            transition
            text-white
          "
        >

          <LogOut/>

          Logout

        </button>

      </div>

    </aside>
  );
}

export default Sidebar;