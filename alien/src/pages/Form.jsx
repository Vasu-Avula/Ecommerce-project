import axios from 'axios'
import React, { useEffect } from 'react'
import './form.css';
export default function Form() {
    let [formData, setFormData] = React.useState({ id: '', name: '', tech: '' });
    const [alienList, setAlienList] = React.useState([]);
    const [error, setError] = React.useState("");
    const [isEditing, setIsEditing] = React.useState(false);
    function handleChange(e) {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    }
    const fetchAliens = () => {
        axios.get('http://localhost:8080/api/users/all')
            .then(response => {
                setAlienList(response.data);
            })
    }
    const deleteAlien = (id) => {
        if (window.confirm("Delete this alien?")) {
            axios.delete(`http://localhost:8080/api/users/delete/${id}`)
                .then(() => fetchAliens()) // Refresh the list
                .catch(error => setError("Could not delete."));
        }
    };
    const loadForEdit = (alien) => {
        setFormData({
            id: alien.id,
            name: alien.name,
            tech: alien.tech
        });
        setIsEditing(true);
        setError(""); // Clear any previous errors
    };
    const updateAlien = () => {
        axios.put('http://localhost:8080/api/users/update', formData)
            .then(response => {
                alert("Updated Successfully!");
                setFormData({ id: '', name: '', tech: '' }); // Clear form
                setIsEditing(false); // Switch back to "Add" mode
                fetchAliens(); // Refresh list
            })
            .catch(err => {
                console.error(err);
                setError("Update Failed. Check if the ID exists.");
            });
    };
    function handleEvent(e) {
        e.preventDefault();
        setError('');
        if (isEditing) {
            updateAlien();
        }
        else {
            if (!formData.id) {
                setError("Please enter a valid ID");
                return;
            }
            axios.post('http://localhost:8080/api/users/add', formData)
                .then(res => {
                    console.log("Data saved:", res.data)
                })
                .catch(err => {
                    // Check if the server sent back our "Conflict" message
                    if (err.response && err.response.status === 409) {
                        setError(err.response.data);
                    } else {
                        setError("No duplicate id.");
                    }
                })

        }

    }
    return (
        <>
            <div className="container">
                {error && <div style={{ color: 'red', border: '1px solid red', padding: '10px', marginBottom: '10px' }}> {error} </div>}
                <form onSubmit={handleEvent}>
                    <label>ID:</label>
                    <input type="number" name="id" value={formData.id} onChange={handleChange} />

                    <label>Name:</label>
                    <input type="text" name="name" value={formData.name} onChange={handleChange} />

                    <label>Tech:</label>
                    <input type="text" name="tech" value={formData.tech} onChange={handleChange} />

                    <button type="submit">Submit</button>
                </form>
            </div>
            <button type="button" onClick={fetchAliens}>Get All Details</button>

            <h3>Alien List:</h3>
            <ul>
                {alienList.map(alien => (
                    <li key={alien.id}>
                        {alien.id} - {alien.name} ({alien.tech})
                        <button
                            type="button"
                            onClick={() => loadForEdit(alien)}
                            style={{ backgroundColor: '#f39c12', color: 'black', marginRight: '5px' }}>
                            Edit
                        </button>
                        <button onClick={() => deleteAlien(alien.id)} style={{ backgroundColor: 'red', color: 'black' }}>
                            Delete
                        </button>
                    </li>
                ))}
            </ul>

        </>
    )
}