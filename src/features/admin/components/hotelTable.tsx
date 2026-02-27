import ButtonsHotel from "./buttonsHotel";
import { useHotels } from "../../../hooks/useHotelsRooms";
import Spinner from "../../../components/spinner";

const HotelTable = () => {
    const {hotels, loading} = useHotels();

    if(loading) {
        return (
            <Spinner size="large" message="Cargando hoteles..." />
        )
    }

    if (hotels.length === 0) {
        return (
            <div className="not-hotels">
                <p>No hay hoteles registrados</p>
            </div>
        )
    }

    return (
        <div className="container-hotels">
            <h2 className="hotels-title">HOTELES</h2>
            <table className="hotels-table"> 
                <thead className="hotels-table-header">
                    <tr>
                        <th className="h-table-header-column">ID</th>
                        <th className="h-table-header-column">Nombre</th>
                        <th className="h-table-header-column">Ubicación</th>
                        <th className="h-table-header-column">Estado</th>
                        <th className="h-table-header-column">Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {hotels.map((hotel) => (
                        <tr key={hotel.id}>
                            <td>{hotel.name}</td>
                            <td>{hotel.location}</td>
                            <td>{hotel.state}</td>
                            <td><ButtonsHotel hotel={hotel}/></td>
                        </tr>
                        ))
                    }
                </tbody>
            </table>
        </div>
    )
}

export default HotelTable;