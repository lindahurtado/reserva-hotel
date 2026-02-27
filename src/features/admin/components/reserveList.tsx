import Spinner from "../../../components/spinner";
import { useBooking } from "../../../hooks/useBooking";
import { useParams } from "react-router-dom";

const ReserveList = () => {
    const { loading, bookings } = useBooking();
    const { id: reserveId } = useParams<{ id: string; }>();

    const reserve = bookings.find(r => r.id === Number(reserveId));
    
    if (loading) {
        return (
            <Spinner size="large" message="Cargando habitaciones..." />
        )
    }

    if (bookings.length === 0) {
        return (
            <div className="not-rooms">
                <p>No hay habitaciones registradas</p>
            </div>
        )
    }

    return (
       <div className="admin-reserve-list">
            <h2 className="admin-reserve-title">RESERVAS</h2>
            <div className="admin-reserve-table">
                {bookings.map((reserve) => (
                    <div key={reserve.id} className="admin-reserve-row">
                        <div className="admin-reserve-data">
                            <p>Número de la reserva: {reserve.id}</p>
                            <p>Hotel: {reserve.hotelId}</p>
                        </div>
                        <div className="admin-reserve-data">
                            <a href={'#reserveDetail'}>Ver detalle</a>
                        </div>
                    </div>
                ))}
            </div>
            <section id="reserveDetail" className="admin-reserve-detail">
                <h3 className="admin-reserve-subtitle">Detalle de la reserva {reserve?.id}</h3>
                <p className="admin-reserve-value">Hotel: {reserve?.hotelId}</p>
                <p className="admin-reserve-value">Habitación: {reserve?.roomId}</p>
                <p className="admin-reserve-value">Fecha de check-in: {new Date(reserve?.checkInDate || new Date()).toLocaleDateString()}</p>
                <p className="admin-reserve-value">Fecha de check-out: {new Date(reserve?.checkOutDate || new Date()).toLocaleDateString()}</p>
                <p className="admin-reserve-value">Total a pagar: ${reserve?.totalPrice}</p>
                {reserve?.guests.map((guest) => (
                    <div key={guest.numberDocument} className="admin-reserve-guest">
                        <p className="admin-reserve-value">Nombre: {guest.name}</p> 
                        <p className="admin-reserve-value">Número de documento: {guest.numberDocument}</p>
                    </div>
                ))}
            </section>
        </div>
    )
}

export default ReserveList;