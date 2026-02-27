import { useHotels } from "../../../hooks/useHotelsRooms";
import type { Hotel, Room } from "../../../models/hotelModel";

interface ButtonsHotelProps {
    hotel?: Hotel;
    room?: Room;
}

const ButtonsHotel = ({ hotel, room }: ButtonsHotelProps) => {
    const { deleteHotel, disableHotel, updateHotel, deleteRoom, disableRoom, updateRoom } = useHotels();

    const handleChangeHotel = async (e: React.ChangeEvent<HTMLSelectElement>) => {
        const { value } = e.target;
        if(hotel) {
            await disableHotel(hotel.id, value === 'true');
        }
    }

    const handleChangeRoom = async (e: React.ChangeEvent<HTMLSelectElement>) => {
        const { value } = e.target;
        if(room) {
            await disableRoom(room.id, value === 'true');
        }
    }

    return (
        <div>
            <select 
                name="state"
                value={hotel ? hotel.state.toString() : room ? room.state.toString() : "true"}
                onChange={hotel ? handleChangeHotel : handleChangeRoom}
                className="hotels-state-checkbox"
            >
                <option value="true">Activo</option>
                <option value="false">Inactivo</option>
            </select>
            <button className="button-edit" onClick={() => hotel ? updateHotel(hotel) : room ? updateRoom(room) : null}>
                <span className="material-symbols-outlined">edit</span>
                Editar Hotel
            </button>
            <button className="button-delete" onClick={() => hotel ? deleteHotel(hotel.id) : room ? deleteRoom(room.id) : null}>
                <span className="material-symbols-outlined">delete</span>
                Eliminar Hotel
            </button>
        </div>
    )
}

export default ButtonsHotel;