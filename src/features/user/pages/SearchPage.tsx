import { useSearchParams } from 'react-router-dom';
import { useHotels } from '../../../hooks/useHotelsRooms';
import HotelCard from "../components/hotelCard"
import Spinner from '../../../components/spinner';

const SearchPage = () => {
    const [searchParams] =useSearchParams();
    const { hotels, loading } = useHotels();

    const location = searchParams.get('location') || '';
    const countGuests = Number(searchParams.get('countGuests')) || 0;

    const filteredHotels = hotels.filter(hotel => {
        const hotelLocation = (hotel.location || "").trim().toLowerCase();
        const searchLocation = (location || "").trim().toLowerCase();
        const mLocation = hotelLocation.includes(searchLocation);
        const capacity = hotel.rooms.some(room => Number(room.typeRoom) >= Number(countGuests));
        console.log(`Hotel: ${hotel.name} | Ubicacion Ok: ${mLocation} | Capacidad Ok: ${capacity} | rooms: ${hotel.rooms}`);
        return mLocation && capacity && hotel.state;
    });

    if(loading) {
        return (
            <Spinner size="large" message="Cargando hoteles..." />
        )
    }

    return (
        <div className='user-result'>
            <h2 className='user-result-title'>Resultados de la busqueda {location}</h2>
            <div className='user-result-search'>
                {filteredHotels.length > 0 ? (
                    filteredHotels.map((hotel, index) => (
                        <HotelCard hotel={hotel} key={index}/>
                    ))
                    ) : (
                    <p className='user-result-not'>
                        No se encontraron hoteles con esos criterios
                    </p>
                )}
            </div>
        </div>
    )
}

export default SearchPage;