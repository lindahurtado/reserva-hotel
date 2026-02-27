import type { Hotel } from "../../../models/hotelModel";
import { useNavigate } from "react-router-dom";
import "../../../styles/user/userHotelResult.css"

interface HotelCardProps {
    hotel: Hotel;
    buttonHidden?: string
}

const HotelCard = ({hotel, buttonHidden}: HotelCardProps) => {
    const navigate = useNavigate();

    const activeRooms = hotel.rooms?.filter(room => room.state) || [];

    const minPriceRoom = activeRooms.length > 0 
        ? [...activeRooms].sort((a, b) => (a.baseCost + a.tax) - (b.baseCost + b.tax))[0]
        : null;

    const totalPrice = minPriceRoom 
        ? (minPriceRoom.baseCost + minPriceRoom.tax) 
        : 0;

    return (
        <div className="hotel-card">
            <div className="hotel-card-info">
                <h3 className="hotel-card-name">{hotel.name}</h3>
                <p className="hotel-card-location">{hotel.location}</p>
            </div>
            <div className="hotel-card-cost">
                <p className="hotel-card-price">Precio desde: ${totalPrice.toLocaleString()}</p>
                <button 
                    onClick={() => navigate(`/hotels/${hotel.id}`)}
                    className={`hotel-card-button ${buttonHidden}`}
                >
                    Ver Detalle
                </button>
            </div>
        </div>
    );
}

export default HotelCard;