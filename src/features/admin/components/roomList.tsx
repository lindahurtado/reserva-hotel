import Spinner from "../../../components/spinner";
import { useHotels } from "../../../hooks/useHotelsRooms";
import { useParams } from "react-router-dom";
import ButtonsHotel from "./buttonsHotel";

const RoomList = () => {
    const { hotels, loading, disableRoom } = useHotels();
    const { id: hotelId } = useParams<{ id: string; }>();

    const hotel = hotels.find(h => h.id === Number(hotelId));
    const rooms = hotel ? hotel.rooms : [];
    
    if (loading) {
        return (
            <Spinner size="large" message="Cargando habitaciones..." />
        )
    }

    if (hotels.length === 0) {
        return (
            <div className="not-rooms">
                <p>No hay habitaciones registradas</p>
            </div>
        )
    }

    return (
        <div>
            <h2>Habitaciones del Hotel {hotel?.name}</h2>
            <div>
                {rooms.map((room) => (
                    <div key={room.id}>
                        <div>
                            <p>Precio base: ${room.baseCost}</p>
                            <p>Impuestos: ${room.tax}</p>
                            <p>Tipo de habitación: ${room.typeRoom}</p>
                            <p>Estado: {room.state ? "Activo" : "Inactivo"}</p>
                            <p>Ubicación: ${room.location}</p>
                        </div>
                        <div>
                            <button onClick={() => disableRoom(room.id, !room.state)}>
                                {room.state ? "Deshabilitar" : "Habilitar"}
                            </button>
                        </div>
                        <ButtonsHotel room={room} />
                    </div>
                ))}
            </div>
        </div>
    )
}

export default RoomList;