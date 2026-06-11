function Dashboard({ user, setUser, setPage }) {
    const handleLogout=()=>{
        setUser(null);
        setPage("login");
    };
    return(
        <div>
            <h1> Welcome {user?.name} </h1>
            <h3>Dashboard</h3>
            <button onClick={handleLogout}>
                Logout
            </button>
        </div>
    );
}
export default Dashboard;