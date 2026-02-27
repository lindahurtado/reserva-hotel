import "../../../styles/admin/adminRooms.css"
import { useState } from "react";
import { useHotels } from "../../../hooks/useHotelsRooms";
import type { Room } from "../../../models/hotelModel";

interface RoomFormProps {
    roomToEdit?: Room;
}

const RoomForm = ({ roomToEdit }: RoomFormProps) => {
    const [close, setClose] = useState(false);
    const formRoom = document.getElementById("hotelForm") as HTMLFormElement;
    const onClose = () => {
        if(close) {
            const response = window.confirm("¿Desea cancelar la operación? Se perderán los cambios no guardados.");
            if (response) {
                setClose(false);
                formRoom.reset();
            }
        } else {
            setClose(false);
            formRoom.reset();
        }
    };
    const { createRoom, updateRoom } = useHotels();
    const [formData, setFormData] = useState<Omit<Room, 'id' | 'type'>> ({
        baseCost: 0,
        tax: 0,
        typeRoom: '',
        location: '',
        state: true,
        hotelId: 0,
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prevData => ({
            ...prevData,
            [name]: name === 'state' ? value === 'true' : value,
        }));
    };

    return (
        <form id="formRoom" className="admin-room-form">
            <h2 className="admin-room-title">{roomToEdit ? "Editar Habitación" : "Crear Nueva Habitación"}</h2>
            <div className="admin-room-input">
                <label>Costo Base:</label>
                <input 
                    type="text"
                    required
                    name="baseCost"
                    value={formData.baseCost}
                    onChange={handleChange}
                />
            </div>
            <div className="admin-room-input">
                <label>Impuesto:</label>
                <input 
                    type="text"
                    required
                    name="tax"
                    value={formData.tax}
                    onChange={handleChange}
                />
            </div>
            <div className="admin-room-input">
                <label>Tipo de habitación:</label>
                <input 
                    type="text"
                    required
                    name="typeRoom"
                    value={formData.typeRoom}
                    onChange={handleChange}
                />
            </div>
            <div className="admin-room-input">
                <label>Ubicación:</label>
                <input 
                    type="text"
                    required
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                />
            </div>
            <div className="admin-room-input">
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
            <div className="admin-room-buttons">
                <button type="button" onClick={() => {
                    if (roomToEdit) {
                        updateRoom({ id: roomToEdit.id, ...formData });
                    } else {
                        createRoom({ ...formData });
                    }
                    onClose();
                }}>
                    {roomToEdit ? "Actualizar" : "Crear"}
                </button>
                <button type="button" onClick={onClose} className={close ? "hidden" : ""}>Cancelar</button>
            </div>
        </form>
    )
}

export default RoomForm