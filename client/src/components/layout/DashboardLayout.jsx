import Sidebar from "./Sidebar";

function DashboardLayout({
  children,
  user,
  setUser,
  setPage,
  currentPage,
}) {
  const handleLogout = () => {
    setUser(null);
    setPage("login");
  };

  return (
    <div className="flex min-h-screen bg-slate-950">

      <Sidebar
        setPage={setPage}
        currentPage={currentPage}
        handleLogout={handleLogout}
      />

      <main className="flex-1 overflow-y-auto">

        {children}

      </main>

    </div>
  );
}

export default DashboardLayout;