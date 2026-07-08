import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login() {

    const navigate = useNavigate();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const [error, setError] = useState("");

    const handleLogin = (e) => {

        e.preventDefault();

        setError("");

        if (username === "" || password === "") {
            setError("Please fill all fields");
            return;
        }

        let users = JSON.parse(localStorage.getItem("users")) || [];

        const validUser = users.find(
            (user) =>
                user.username === username &&
                user.password === password
        );

        if (!validUser) {
            setError("Invalid Username or Password");
            return;
        }

        localStorage.setItem(
            "loggedInUser",
            JSON.stringify(validUser)
        );

        localStorage.setItem(
    "loggedInUser",
    JSON.stringify(validUser)
);

window.location.href = "/add";

    };

    return (

        <div className="container">

            <h2>Store Manager Login</h2>

            {error && <p className="error">{error}</p>}

            <form onSubmit={handleLogin}>

                <input
                    type="text"
                    placeholder="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button type="submit">
                    Login
                </button>

            </form>

            <div className="link">

                Don't have an account?

                <br /><br />

                <Link to="/signup">
                    Signup Here
                </Link>

            </div>

        </div>

    );

}

export default Login;