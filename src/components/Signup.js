import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Signup() {

    const navigate = useNavigate();

    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleSignup = (e) => {

        e.preventDefault();

        setError("");
        setSuccess("");

        if (
            username === "" ||
            email === "" ||
            password === "" ||
            confirmPassword === ""
        ) {
            setError("Please fill all fields");
            return;
        }

        if (password !== confirmPassword) {
            setError("Passwords do not match");
            return;
        }

        let users = JSON.parse(localStorage.getItem("users")) || [];

        const existingUser = users.find(
            (user) => user.username === username
        );

        if (existingUser) {
            setError("Username already exists");
            return;
        }

        const newUser = {
            username,
            email,
            password,
        };

        users.push(newUser);

        localStorage.setItem("users", JSON.stringify(users));

        setSuccess("Signup Successful!");

        setUsername("");
        setEmail("");
        setPassword("");
        setConfirmPassword("");

        setTimeout(() => {
            navigate("/");
        }, 1500);
    };

    return (

        <div className="container">

            <h2>Store Manager Signup</h2>

            {error && <p className="error">{error}</p>}

            {success && <p className="success">{success}</p>}

            <form onSubmit={handleSignup}>

                <input
                    type="text"
                    placeholder="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                />

                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Confirm Password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                />

                <button type="submit">
                    Signup
                </button>

            </form>

            <div className="link">

                Already have an account?

                <br /><br />

                <Link to="/">
                    Login Here
                </Link>

            </div>

        </div>

    );

}

export default Signup;