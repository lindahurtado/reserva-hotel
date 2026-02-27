import { useHotels } from "../../../hooks/useHotelsRooms";
import Spinner from "../../../components/spinner";
import HotelCard from "../components/hotelCard";
import { useParams } from "react-router-dom";

const HotelDetailsPage = () => {
    const { hotels, loading } = useHotels();
    const { id } = useParams<{id: string}>();

    if(loading) {
        return <Spinner size="large" message="Cargando hoteles..." />;
    }

    // Buscamos el hotel
    const hotelNew = hotels.find((h) => h.id === Number(id));

    // ERROR CORREGIDO: Añadido 'return' y validación sobre el hotel encontrado
    if(!hotelNew) {
        return (
            <div className="p-10 text-center">
                <p>No se encontró el hotel solicitado...</p>
            </div>
        );
    }

    return (
        <section className="hotel-detail-container">
            <h2>Detalles del hotel: {hotelNew.name}</h2>
            {/* Asegúrate de que HotelCard acepte el tipo Hotel */}
            <HotelCard hotel={hotelNew} buttonHidden="hidden"/>
            
            <div>
                <h3>Habitaciones en este hotel:</h3>
                {hotelNew.rooms && hotelNew.rooms.length > 0 ? (
                    hotelNew.rooms.map(room => (
                        // IMPORTANTE: Añade una 'key' única para evitar advertencias en consola
                        <div key={room.id} className="room-card">
                            <p>Habitación Tipo: {room.typeRoom}</p>
                            <p>PrecioBase: {room.baseCost}</p>
                            <p>Impuesto: {room.tax}</p>
                        </div>
                    ))
                ) : (
                    <p>No se encontraron habitaciones disponibles</p>
                )}
            </div>
        </section>
    );
}

export default HotelDetailsPage;