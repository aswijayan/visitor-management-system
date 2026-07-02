import { useState } from "react";

import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import AddVisitor from "./pages/AddVisitor";
import ViewVisitors from "./pages/ViewVisitors";

function App() {
  const [page, setPage] = useState("login");
  const [user, setUser] = useState(null);
  return (
    <div>
      {page === "login" ? (
        <Login setPage={setPage} setUser={setUser} />
      ) : page === "signup" ? (
        <Signup setPage={setPage} />
      ) : page === "dashboard" ? (
        <Dashboard user={user} setUser={setUser} setPage={setPage} />
      ) : page === "addVisitor" ? (
        <AddVisitor setPage={setPage}/>
      ) : (
        <ViewVisitors setPage={setPage}/>
      )}
    </div>
  );
}

export default App;
