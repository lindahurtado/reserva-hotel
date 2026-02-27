import { useState } from "react";
import { useHotels} from "../../../hooks/useHotelsRooms";
import type { Hotel } from "../../../models/hotelModel";
import "../../../styles/admin/adminHotels.css"

interface HotelFormProps {
    hotel?: Hotel;
    onCloseSuccess?: () => void; // Prop para cerrar el modal desde afuera
}

const HotelForm = ({ hotel, onCloseSuccess }: HotelFormProps) => {
    const { updateHotel, createHotels } = useHotels();

    const initialFormState = {
        name: '',
        location: '',
        state: true,
        rooms: [],
    };

    const [formData, setFormData] = useState(() => {
        return hotel ? {
            name: hotel.name,
            location: hotel.location,
            state: hotel.state,
            rooms: hotel.rooms || [],
        } : {
            name: '',
            location: '',
            state: true,
            rooms: [],
        };
    });
    
    const [isDirty, setIsDirty] = useState(false);


    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setIsDirty(true); // El usuario empezó a escribir
        setFormData(prev => ({
            ...prev,
            [name]: name === 'state' ? value === 'true' : value,
        }));
    };

    const handleCancel = () => {
        if (isDirty) {
            const confirmCancel = window.confirm("¿Desea cancelar? Se perderán los cambios.");
            if (!confirmCancel) return;
        }
        resetForm();
    };

    const resetForm = () => {
        setFormData(initialFormState);
        setIsDirty(false);
        if (onCloseSuccess) onCloseSuccess(); // Avisamos al padre que cierre el modal
    };

    const handleSubmit = async () => {
        if (hotel) {
            await updateHotel({ id: hotel.id, ...formData } as Hotel);
        } else {
            await createHotels(formData);
        }
        resetForm();
    };

    return (
        <form id="hotelForm" className="hotel-form" onSubmit={(e) => e.preventDefault()}>
            <h2 className="hotel-form-title">{hotel ? "Editar Hotel" : "Crear Nuevo Hotel"}</h2>
            <div className="hotel-form-data">
                <label>Nombre:</label>
                <input 
                    type="text"
                    required
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                />
            </div>
            <div className="hotel-form-data">
                <label>Ubicación:</label>
                <input 
                    type="text"
                    required
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                />
            </div>
            <div className="hotel-form-data">
                <label>Estado:</label>
                <select 
                    name="state"
                    value={formData.state.toString()}
                    onChange={(e) => setFormData({ ...formData, state: e.target.value === 'true' })}
                >
                    <option value="true">Activo</option>
                    <option value="false">Inactivo</option>
                </select>
            </div>
            <div className="hotel-form-buttons">
                <button type="button" onClick={handleSubmit}>
                    {hotel ? "Actualizar" : "Crear"}
                </button>
                <button type="button" onClick={handleCancel}>Cancelar</button>
            </div>
        </form>
    )
}

export default HotelForm;