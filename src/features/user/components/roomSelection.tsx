import { useParams, useNavigate } from "react-router-dom";
import { useHotels } from "../../../hooks/useHotelsRooms";
import Spinner from "../../../components/spinner";

const RoomSelection = () => {
    const { hotelId } = useParams<{hotelId: string}>();
    const navigate = useNavigate();
    const { hotels, loading } = useHotels();

    const hotel = hotels.find(h => h.id === parseInt(hotelId || '', 10));

    if(loading) {
        return (
            <Spinner size="large" message="Cargando habitaciones..." />
        )
    }
    
    if(!hotel) {
        return <div>Hotel no encontrado</div>;
    }

    const handleSelectRoom = (roomId: number) => {
        navigate(`/hotel/${hotelId}/room/${roomId}`);
    }

    return (
        <div>
            <h2>Selecciona la habitación del {hotel.name}</h2>

            <h3>Habitaciones disponibles:</h3>
            <div>
                {hotel.rooms.filter(room => room.state).map(room => (
                    <div key={room.id} className="room-card">
                        <div>
                            <h4>Habitación:</h4>
                            <p>Tipo: {room.typeRoom}</p>
                            <p>Ubicación: {room.location}</p>
                        </div>
                        <div>
                            <p>Precio: ${room.baseCost + (room.baseCost * room.tax / 100)}</p>
                            <button 
                                onClick={() => handleSelectRoom(room.id)}
                                disabled={!room.state}
                                className={`${room.state ? "roomEnabled" : "roomDisabled"}`}
                            >
                                {room.state ? "Seleccionar" : "No disponible"}
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default RoomSelection;