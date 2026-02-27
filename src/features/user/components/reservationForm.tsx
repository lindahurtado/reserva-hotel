import { useState } from "react";
import type { Guest, Room, Booking } from "../../../models/hotelModel";
import { useBooking } from "../../../hooks/useBooking";

interface ReservationFormProps {
    room: Room;
    onCreateBooking: (booking: Omit<Booking, 'id' | 'type'>) => void;
    checkIn: Date;
    checkOut: Date;
    countGuests: number;
    totalPriceReserve: number;
}

const ReservationForm: React.FC<ReservationFormProps> = ({ 
    room, onCreateBooking, checkIn, checkOut, countGuests, totalPriceReserve
}) => {
    const [guestArray, setGuestArray] = useState<Guest[]>(Array(countGuests).fill({ fullName: '', documentNumber: '', birthDate: '' }));
    const [roomReserve] = useState<Room | null>(room);
    const [checkInDate] = useState<Date>(checkIn);
    const [checkOutDate] = useState<Date>(checkOut);
    const { createBooking } = useBooking();

    const handleChangeGuest = (index: number, e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        const newGuetsts = [...guestArray];
        newGuetsts[index] = { ...newGuetsts[index], [name]: value };
        setGuestArray(newGuetsts);
    };

    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (guestArray.length > 0 && roomReserve && checkInDate && checkOutDate) {
            const booking: Omit<Booking, 'id' | 'type'> = {
                hotelId: roomReserve.hotelId,
                roomId: roomReserve.id,
                guests: guestArray,
                checkInDate: new Date(checkInDate).toISOString().split('T')[0],
                checkOutDate: new Date(checkOutDate).toISOString().split('T')[0],
                totalPrice: totalPriceReserve,
            };
            await createBooking(booking);
            onCreateBooking(booking);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <h2>Formulario de Reserva</h2>
            </div>
            {guestArray.map((guest, index) => (
                <div key={index}>
                    <h3>Datos del huesped {index + 1}</h3>
                    <div>
                        <label>Nombre</label>
                        <input 
                            type="text" 
                            name="name" 
                            value={guest.name} 
                            onChange={(e) => handleChangeGuest(index, e)}
                            required 
                        />
                    </div>
                    <div>
                        <label>Fecha de nacimiento</label>
                        <input 
                            type="date" 
                            name="birthDate" 
                            value={guest.birthDate} 
                            onChange={(e) => handleChangeGuest(index, e)} 
                            required
                        />
                    </div>
                    <div>
                        <label>Genero</label>
                        <input 
                            type="text" 
                            name="gender" 
                            value={guest.gender} 
                            onChange={(e) => handleChangeGuest(index, e)} 
                            required
                        />
                    </div>
                    <div>
                        <label>Tipo de documento</label>
                        <select 
                            name="typeDocument" 
                            onChange={(e) => handleChangeGuest(index, e)}
                        >
                            <option>CC</option>
                            <option>CE</option>
                            <option>Pasaporte</option>
                        </select>
                    </div>
                    <div>
                        <label>Numero de documento</label>
                        <input 
                            type="number" 
                            name="numberDocument" 
                            value={guest.numberDocument} 
                            onChange={(e) => handleChangeGuest(index, e)} 
                            required
                        />
                    </div>
                    <div>
                        <label>Email</label>
                        <input 
                            type="email" 
                            name="email" 
                            value={guest.email} 
                            onChange={(e) => handleChangeGuest(index, e)}
                            required
                        />  
                    </div>
                    <div>
                        <label>Telefono</label>
                        <input 
                            type="number" 
                            name="phone" 
                            value={guest.phone} 
                            onChange={(e) => handleChangeGuest(index, e)}
                            required
                        />
                    </div>
                </div>
            ))}
            <button type="submit">
                Crear Reserva
            </button>
        </form>
    )

}

export default ReservationForm;