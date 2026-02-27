import { useParams, useLocation } from "react-router-dom";
import { useHotels } from "../../../hooks/useHotelsRooms";
import ReservationForm from '../components/reservationForm';
import { useGuest } from '../../../hooks/useGuest';
import { useState } from "react";
import type { Booking } from "../../../models/hotelModel";

const ReservationPage = () => {
    const { hotelId, roomId } = useParams();
    const { search } =  useLocation();
    const { hotels } = useHotels();
    const { guests } = useGuest();
    const [priceRoom, setPriceRoom] = useState(0);
    const [totalDays, setTotalDays] = useState(0);
    const [start, setStart] = useState(new Date());
    const [end, setEnd] = useState(new Date());

    const onCreateBooking = async (formData: Omit<Booking, 'id' | 'type'>) => {
        const query = new URLSearchParams(search);
        const checkInBooking = query.get('checkIn');
        const checkOutBooking = query.get('checkOut');
        const room = hotel?.rooms.find(r => r.id === Number(roomId));
        
        if(room?.baseCost !== undefined && room.tax !== undefined) {
            const total = room.baseCost + room.tax; 
            setPriceRoom(total);
        }

        if(checkInBooking && checkOutBooking) {
            setStart(new Date(checkInBooking));
            setEnd(new Date(checkOutBooking));

            const dateMili = start.getTime() - end.getTime();
            const miliDay = 1000 * 60 * 60 * 24;
            setTotalDays(Math.floor(dateMili / miliDay));
        }
        
        const priceRoomNew = priceRoom * totalDays
        setPriceRoom(priceRoomNew);

        formData = {
            roomId: Number(roomId),
            hotelId: Number(hotelId),
            guests: guests,
            checkInDate: start.toISOString().split('T')[0],
            checkOutDate: end.toISOString().split('T')[0],
            totalPrice: priceRoom,
        }

        console.log("Enviando datos:", formData);
    }

    const hotel = hotels.find(h => h.id === Number(hotelId));
    const room = hotel?.rooms.find(r => r.id === Number(roomId));


    if(!hotel || !room) return <p>Cargando información de la reserva...</p>;

    return (
        <div>
            <ReservationForm 
                room={room}
                onCreateBooking={onCreateBooking}
                checkIn={start}
                checkOut={end}
                countGuests={guests.length}
                totalPriceReserve={priceRoom}
            />
        </div>
    )
}

export default ReservationPage;