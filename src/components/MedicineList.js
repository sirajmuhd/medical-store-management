import { useEffect, useState } from "react";

function MedicineList() {

    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

    const [medicines, setMedicines] = useState([]);
    const [search, setSearch] = useState("");

    const [currentPage, setCurrentPage] = useState(1);

    const medicinesPerPage = 3;

    const [editId, setEditId] = useState(null);

    const [editMedicine, setEditMedicine] = useState("");

    const [editStock, setEditStock] = useState("");

    useEffect(() => {

        loadMedicines();

    }, []);

    const loadMedicines = () => {

        let allMedicines =
            JSON.parse(localStorage.getItem("medicines")) || [];

        const userMedicines = allMedicines.filter(

            item => item.username === loggedInUser.username

        );

        setMedicines(userMedicines);

    };

    const deleteMedicine = (id) => {

        let allMedicines =
            JSON.parse(localStorage.getItem("medicines")) || [];

        allMedicines = allMedicines.filter(

            item => item.id !== id

        );

        localStorage.setItem(

            "medicines",

            JSON.stringify(allMedicines)

        );

        loadMedicines();

    };

    const startEdit = (medicine) => {

        setEditId(medicine.id);

        setEditMedicine(medicine.medicine);

        setEditStock(medicine.stock);

    };

    const saveEdit = (id) => {

        let allMedicines =
            JSON.parse(localStorage.getItem("medicines")) || [];

        allMedicines = allMedicines.map(item =>

            item.id === id

                ? {
                    ...item,
                    medicine: editMedicine,
                    stock: editStock
                }

                : item

        );

        localStorage.setItem(

            "medicines",

            JSON.stringify(allMedicines)

        );

        setEditId(null);

        loadMedicines();

    };

    const filteredMedicines = medicines.filter(

        item =>

            item.medicine.toLowerCase().includes(

                search.toLowerCase()

            )

    );

    const lastIndex = currentPage * medicinesPerPage;

    const firstIndex = lastIndex - medicinesPerPage;

    const currentMedicines = filteredMedicines.slice(

        firstIndex,

        lastIndex

    );

    const totalPages = Math.ceil(

        filteredMedicines.length / medicinesPerPage

    );

    return (

        <div className="table-container">

            <h2 style={{ marginBottom: "20px" }}>
                Medicine List
            </h2>

            <input

                className="search"

                type="text"

                placeholder="Search Medicine"

                value={search}

                onChange={(e) => {

                    setSearch(e.target.value);

                    setCurrentPage(1);

                }}

            />

            <table>

                <thead>

                    <tr>

                        <th>Medicine</th>

                        <th>Stock</th>

                        <th>Added Time</th>

                        <th>Action</th>

                    </tr>

                </thead>

                <tbody>

                    {

                        currentMedicines.length === 0 ?

                            <tr>

                                <td colSpan="4">

                                    No Medicines Found

                                </td>

                            </tr>

                            :

                            currentMedicines.map(item => (

                                <tr key={item.id}>

                                    <td>

                                        {

                                            editId === item.id ?

                                                <input

                                                    value={editMedicine}

                                                    onChange={(e) =>

                                                        setEditMedicine(e.target.value)

                                                    }

                                                />

                                                :

                                                item.medicine

                                        }

                                    </td>

                                    <td>

                                        {

                                            editId === item.id ?

                                                <input

                                                    value={editStock}

                                                    onChange={(e) =>

                                                        setEditStock(e.target.value)

                                                    }

                                                />

                                                :

                                                item.stock

                                        }

                                    </td>

                                    <td>

                                        {item.time}

                                    </td>

                                    <td>

                                        {

                                            editId === item.id ?

                                                <button

                                                    className="edit"

                                                    onClick={() =>

                                                        saveEdit(item.id)

                                                    }

                                                >

                                                    Save

                                                </button>

                                                :

                                                <button

                                                    className="edit"

                                                    onClick={() =>

                                                        startEdit(item)

                                                    }

                                                >

                                                    Edit

                                                </button>

                                        }

                                        <button

                                            className="delete"

                                            onClick={() =>

                                                deleteMedicine(item.id)

                                            }

                                        >

                                            Delete

                                        </button>

                                    </td>

                                </tr>

                            ))

                    }

                </tbody>

            </table>

            <div className="pagination">

                {

                    [...Array(totalPages)].map((_, index) => (

                        <button

                            key={index}

                            onClick={() =>

                                setCurrentPage(index + 1)

                            }

                        >

                            {index + 1}

                        </button>

                    ))

                }

            </div>

        </div>

    );

}

export default MedicineList;