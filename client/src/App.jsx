import { useState } from "react";

import Signup from "./components/Signup";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import AddVisitor from "./components/AddVisitor";
import ViewVisitors from "./components/ViewVisitors";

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
