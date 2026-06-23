function Dashboard({ user, setUser, setPage }) {

    const handleLogout = () => {
        setUser(null);
        setPage("login");
    };

    return (
        <div>

            <h1>Welcome {user?.name}</h1>

            <button
                onClick={() => setPage("addVisitor")}
            >
                Add Visitor
            </button>

            <button
                onClick={() => setPage("viewVisitors")}
            >
                View Visitors
            </button>

            <br /><br />

            <button onClick={handleLogout}>
                Logout
            </button>

        </div>
    );
}

export default Dashboard;