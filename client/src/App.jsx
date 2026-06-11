import { useState } from "react";

import Signup from "./components/Signup";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";

function App() {
  const [page, setPage] = useState("login");
  const [user, setUser] = useState(null);
  return (
    <div>
      {page === "login" ? (
        <Login setPage={setPage} setUser = {setUser}/>
      ) : page === "signup" ? (
        <Signup setPage={setPage} />
      ) : (
        <Dashboard user={ user } setUser = {setUser} setPage={setPage}/>
      )}
    </div>
  );
}

export default App;
