import { useHotels } from "../../../hooks/useHotelsRooms";
import HotelTable from "../components/hotelTable";
import HotelForm from "../components/hotelForm";
import Spinner from "../../../components/spinner";
import "../../../styles/admin/adminHotels.css"

const HotelPage = () => {
    const { loading } = useHotels();

    if(loading) {
        return (
            <Spinner size="large" message="Cargando hoteles..." />
        )
    }

    return(
        <div className="admin-hotels">
            <div className="admin-hotels-header">
                <label className="admin-hotels-title">Gestión de Hoteles</label>
                <a href="#hotelForm" className="admin-hotels-create">Crear Hotel</a>
            </div>
            <div className="admin-hotels-table">
                <HotelTable />
            </div>
            <section id="hotelForm" className="admin-hotels-form">
                <HotelForm />
            </section>
        </div>
    )
}

export default HotelPage;   