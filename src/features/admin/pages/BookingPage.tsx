import "../../../styles/admin/adminBoking.css"
import { useBooking } from "../../../hooks/useBooking";
import Spinner from "../../../components/spinner";
import ReserveList from "../components/reserveList";

const BookingPage = () => {
    const { loading } = useBooking();

    if(loading) {
        return (
            <Spinner size="large" message="Cargando reservas..." />
        )
    }

    return (
        <div className="admin-reserves">
            <label className="admin-reverses-title">Reservas</label>
            <div>
                <ReserveList />
            </div>
        </div>
    )
}

export default BookingPage;