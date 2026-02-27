import { useNavigate } from "react-router-dom";
import { useState } from "react";
import "../../../styles/user/userSearch.css"

const SearchBar = () => {
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState({
        location: '',
        checkIn: '',
        checkOut: '',
        countGuests: 1,
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setSearchTerm({
            ...searchTerm,
            [name]: name === 'countGuests' ? parseInt(value, 10) : value,
        });
    }

    const handleSearch = () => {
        const { location, checkIn, checkOut, countGuests } = searchTerm;
        
        const params = new URLSearchParams({
            location,
            checkIn,
            checkOut,
            countGuests: countGuests.toString()
        });

        navigate(`/search?${params.toString()}`);
    }

    return (
        <form onSubmit={(e) => e.preventDefault()} className="search-form">
            <div className="search-form-data">
                <label>Ubicación:</label>
                <input
                    type="text"
                    name="location"
                    value={searchTerm.location}
                    onChange={handleInputChange}
                />
            </div>
            <div className="search-form-dates">
                <div className="search-form-data">
                    <label>Fecha de entrada:</label>
                    <input
                        type="date"
                        name="checkIn"
                        value={searchTerm.checkIn}
                        onChange={handleInputChange}
                    />
                </div>
                <div className="search-form-data">
                    <label>Fecha de salida:</label>
                    <input
                        type="date"
                        name="checkOut"
                        value={searchTerm.checkOut}
                        onChange={handleInputChange}
                    />
                </div>
            </div>
            <div className="search-form-data">
                <label>Huespedes:</label>
                <select
                    name="countGuests"
                    value={searchTerm.countGuests}
                    onChange={handleInputChange}
                >
                    {[1, 2, 3, 4, 5].map(num => (
                        <option key={num} value={num}>{num}</option>
                    ))}
                </select>
            </div>
            <button 
                type="button"
                onClick={handleSearch}
                className="search-form-button" 
            >
                Buscar
            </button>
        </form>
    )
}

export default SearchBar;