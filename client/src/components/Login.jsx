import { useState } from "react";

function Login({ setPage, setUser }){
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const handleSubmit = async (e) => {
        e.preventDefault();
        try{
            const response = await fetch(
                "http://localhost:5000/api/auth/login",
                {
                    method: "POST",
                    headers: {
                        "Content-Type" : "application/json"
                    },
                    body: JSON.stringify({
                        email, password
                    })
                }
            );
            const data = await response.json();
            console.log(data);
            if(response.ok){
                setUser(data.user)
                setPage("dashboard");
                setEmail("");
                setPassword("");
            }else{
                alert(data.message);
            }
            
        }catch(error){
            console.error(error);
        }
    };
    return (
        <div>
            <h2>Login Page</h2>
            <form onSubmit = {handleSubmit}>
                <div>
                    <label>Email</label>
                    <br/>
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}/>
                </div>
                <br/>
                <div>
                    <label>Password</label>
                    <br/>
                    <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />

                </div>
                <br/>

                <button type="submit">
                    Login
                </button>

                <p>
                    Don't have an account?
                    <button type = "button" onClick={()=> setPage("signup")}>
                        Register
                    </button>
                </p>
            </form>

          
        </div>
    );
}

export default Login;