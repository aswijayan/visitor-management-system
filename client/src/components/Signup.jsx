import { useState } from "react";

function Signup(){
    const [name, setName] = useState("");
    const [dob, setDob] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        if(password !== confirmPassword){
            alert("Passwords do not match");
            return;
        }
        try{
            const response = await fetch(
                "http://localhost:5000/api/auth/signup",
                {
                    method: "POST",
                    headers: {
                        "Content-Type" : "application/json"
                    },
                    body: JSON.stringify({
                        name, dob, email, phone, password
                    })
                }
            );
            const data = await response.json();
            alert(data.message);

            if(response.ok){
                setName("");
                setDob("");
                setEmail("");
                setPhone("");
                setPassword("");
                setConfirmPassword("");
            }
        }catch(error){
            console.error(error);
        }
    };
    return(
        <div>
            <h2> Signup page </h2>

            <form onSubmit={handleSubmit}>
                <div>
                    <label>Name</label>
                    <br/>
                    <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
                    <p>You typed: {name}</p>
                </div>

                <br />
                <div>
                    <label>DOB</label>
                    <br/>
                    <input type="date" value={dob} onChange={(e) => setDob(e.target.value)} />
                </div>
                <br/>
                <div>
                    <label>Email</label>
                    <br/>
                    <input type="email" value={email} onChange = {(e) => setEmail(e.target.value)}/>
                </div>
                <br/>
                <div>
                    <label>Phone</label>
                    <br/>
                    <input type="text" value={phone} onChange = {(e) => setPhone(e.target.value)} />
                </div>
                <br/>
                <div>
                    <label>Password</label>
                    <br/>
                    <input type="password"  value={password} onChange={(e) => setPassword(e.target.value)}/>
                </div>
                <br />
                <div>
                    <label>Confirm Password</label>
                    <br/>
                    <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)}/>
                </div>
                <br/>

                <button type="submit">
                    Register
                </button>

                <h3>Form Data</h3>
                <p>Name: {name}</p>
                <p>DOB: {dob}</p>
                <p>Email: {email}</p>
                <p>Phone: {phone}</p>
                <p>Password: {password}</p>
                <p>Confirm Password: {confirmPassword}</p>
            </form>
        </div>
    );
}

export default Signup;