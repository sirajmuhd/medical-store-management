import { useState } from "react";

function AddMedicine() {

    const [medicine, setMedicine] = useState("");
    const [stock, setStock] = useState("");

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const addMedicine = (e) => {

        e.preventDefault();

        setError("");
        setSuccess("");

        if (medicine === "" || stock === "") {

            setError("Please fill all fields");

            return;

        }

        const user = JSON.parse(localStorage.getItem("loggedInUser"));

        let medicines =
            JSON.parse(localStorage.getItem("medicines")) || [];

        const userMedicines = medicines.filter(
            (item) => item.username === user.username
        );

        if (userMedicines.length >= 5) {

            setError("Maximum 5 medicines allowed.");

            return;

        }

        medicines.push({

            id: Date.now(),

            username: user.username,

            medicine,

            stock,

            time: new Date().toLocaleString()

        });

        localStorage.setItem(
            "medicines",
            JSON.stringify(medicines)
        );

        setSuccess("Medicine Added Successfully");

        setMedicine("");

        setStock("");

    };

    return (

        <div className="container">

            <h2>Add Medicine</h2>

            {error && <p className="error">{error}</p>}

            {success && <p className="success">{success}</p>}

            <form onSubmit={addMedicine}>

                <input
                    type="text"
                    placeholder="Medicine Name"
                    value={medicine}
                    onChange={(e) => setMedicine(e.target.value)}
                />

                <input
                    type="number"
                    placeholder="Available Stock"
                    value={stock}
                    onChange={(e) => setStock(e.target.value)}
                />

                <button type="submit">
                    Add Medicine
                </button>

            </form>

        </div>

    );

}

export default AddMedicine;