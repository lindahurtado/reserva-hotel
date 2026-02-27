import { useState } from "react";
import { HotelService } from "../services/hotelService";
import type { Booking } from "../models/hotelModel";

export const useBooking = () => {
    const [loading, setLoading] = useState(false);  
    const [bookings, setBookings] = useState<Booking[]>([
        {
            id: 1,
            type: "booking",
            roomId: 1,
            hotelId: 1,
            guests: [
                {
                    numberDocument: 123456,
                    type: "guest",
                    name: "Linda Hurtado",
                    birthDate: "1998-04-25",
                    gender: "Femenino",
                    typeDocument: "CC",
                    email: "ejemplo@gmail.com",
                    phone: 3133000000,
                }
            ],
            checkInDate: "2026-02-20",
            checkOutDate: "2026-02-27",
            totalPrice: 1000000,
        }
    ]);

    // BOOKING //
    const loadBookings = async () => {
        try {
            setLoading(true);
            const data = await HotelService.getBookings();
            setBookings(data);
        } catch (error) {
            console.error("Error al cargar las reservas:", error);
        } finally {
            setLoading(false);
        }
    };

    const createBooking = async (booking: Omit<Booking, 'id' | 'type'>) => {
        try {
            setLoading(true);
            await HotelService.createBookings(booking);
            const data = await HotelService.getBookings();
            setBookings(data);
        } catch (error) {
            console.error("Error al crear la reserva:", error);
        } finally {
            setLoading(false);
        }
    }

    const updateBooking = async (booking: Partial<Booking>) => {
        setLoading(true);
        try {
            await HotelService.updateBookings(booking);
            const data = await HotelService.getBookings();
            setBookings(data);
        } catch (error) {
            console.error("Error al actualizar la reserva:", error);
        } finally {
            setLoading(false);
        }
    };

    const deleteBooking = async (bookingId: number) => {
        try {
            setLoading(true);
            await HotelService.deleteBookings(bookingId);
            const data = await HotelService.getBookings();
            setBookings(data);
        } catch (error) {
            console.error("Error al eliminar la reserva:", error);
        } finally {
            setLoading(false);
        }
    };

    return { 
        bookings, 
        loading,
        loadBookings,
        createBooking, 
        updateBooking, 
        deleteBooking
    }
}