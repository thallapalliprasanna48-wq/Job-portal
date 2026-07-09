import { useState } from "react";
import "./Login.css";

function Login({ setIsLoggedIn }) {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    function handleLogin(e) {
        e.preventDefault();

        if (email === "" || password === "") {
            alert("Please enter email and password");
        } else {
            setIsLoggedIn(true);
            alert("Login Successful");
        }
    }

    return (
        <div className="login-container">
            <div className="login-box">

                <h2>Job Portal Login</h2>

                <form onSubmit={handleLogin}>

                    <input
                        type="email"
                        placeholder="Enter Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />

                    <input
                        type="password"
                        placeholder="Enter Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />

                    <button type="submit">
                        Login
                    </button>

                </form>

                <p>
                    Don't have an account? Register
                </p>

            </div>
        </div>
    );
}

export default Login;