import { Link, useNavigate } from "react-router-dom";

function Navbar() {

    const navigate = useNavigate();

    const logout = () => {

        // Remove logged in user
        localStorage.removeItem("loggedInUser");

        // Go to Login page
        navigate("/", { replace: true });

        // Reload the application
        window.location.reload();

    };

    return (

        <nav>

            <Link to="/add">
                Add Medicine
            </Link>

            <Link to="/medicines">
                Medicine List
            </Link>

            <a
                href="/"
                onClick={(e) => {

                    e.preventDefault();

                    logout();

                }}
            >
                Logout
            </a>

        </nav>

    );

}

export default Navbar;