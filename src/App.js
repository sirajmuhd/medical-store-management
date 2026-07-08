import { Routes, Route, Navigate, useLocation } from "react-router-dom";

import Signup from "./components/Signup";
import Login from "./components/Login";
import Navbar from "./components/Navbar";
import AddMedicine from "./components/AddMedicine";
import MedicineList from "./components/MedicineList";

function App() {

  const location = useLocation();

  const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

  const showNavbar =
    loggedInUser &&
    location.pathname !== "/" &&
    location.pathname !== "/signup";

  return (
    <div>

      {showNavbar && <Navbar />}

      <Routes>

        <Route path="/" element={<Login />} />

        <Route path="/signup" element={<Signup />} />

        <Route
          path="/add"
          element={
            loggedInUser ? (
              <AddMedicine />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />

        <Route
          path="/medicines"
          element={
            loggedInUser ? (
              <MedicineList />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />

      </Routes>

    </div>
  );
}

export default App;