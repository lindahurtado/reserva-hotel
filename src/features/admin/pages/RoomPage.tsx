import { useHotels } from "../../../hooks/useHotelsRooms";
import RoomList from "../components/hotelTable";
import RoomForm from "../components/roomForm";
import Spinner from "../../../components/spinner";
import "../../../styles/admin/adminRooms.css"

const RoomPage = () => {

    const { loading } = useHotels();

    if(loading) {
        return (
            <Spinner size="large" message="Cargando habitaciones..." />
        )
    }

    return(
        <div className="admin-rooms">
            <div className="admin-rooms-header">
                <label className="admin-rooms-title">Gestión de Hoteles</label>
                <a href="#hotelForm" className="admin-rooms-create">Crear Habitación</a>
            </div>
            <div className="admin-rooms-list">
                <RoomList />
            </div>
            <section id="roomForm" className=".admin-rooms-form">
                <RoomForm />
            </section>
        </div>
    )
}

export default RoomPage;   