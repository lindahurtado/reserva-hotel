import { useState } from "react";
import { HotelService } from "../services/hotelService";
import type { Guest } from "../models/hotelModel";

export const useGuest = () => {
    const [loading, setLoading] = useState(false);  
    const [guests, setGuests] = useState<Guest[]>([
        {
            numberDocument: 123456,
            type: "guest",
            name: "Linda Hurtado",
            birthDate: "2026-02-27",
            gender: "Femenino",
            typeDocument: "CC",
            email: "ejemplo@gmail.com",
            phone: 3133000000,
        }
    ])

    const loadGuests = async () => {
        try {
            setLoading(true);
            const data = await HotelService.getGuests();
            setGuests(data);
        } catch (error) {
            console.error("Error al cargar los huéspedes:", error);
        } finally {
            setLoading(false);
        }
    };

    const createGuest = async (guest: Omit<Guest, 'type'>) => {
        try {
            setLoading(true);
            await HotelService.createGuests(guest);
            const data = await HotelService.getGuests();
            setGuests(data);
        } catch (error) {
            console.error("Error al crear el huésped:", error);
        } finally {
            setLoading(false);
        }
    };

    const updateGuest = async (guest: Partial<Guest>) => {
        setLoading(true);
        try {
            await HotelService.updateGuests(guest);
            const data = await HotelService.getGuests();
            setGuests(data);
        } catch (error) {
            console.error("Error al actualizar el huésped:", error);
        } finally {
            setLoading(false);
        }
    };

    const deleteGuest = async (numberDocument: number) => {
        try {
            setLoading(true);
            await HotelService.deleteGuests(numberDocument);
            const data = await HotelService.getGuests();
            setGuests(data);
        } catch (error) {
            console.error("Error al eliminar el huésped:", error);
        } finally {
            setLoading(false);
        }
    };

    return { 
        guests, 
        loading, 
        loadGuests, 
        createGuest, 
        updateGuest, 
        deleteGuest 
    };
}