import { useState } from "react";
import { HotelService } from "../services/hotelService";
import type { Hotel, Room } from "../models/hotelModel";

export const useHotels = () => {
    const [loading, setLoading] = useState(false);  
    const [hotels, setHotels] = useState<Hotel[]>([
        {
            id: 1,
            type: "hotel",
            name: "Hotel Bellavista",
            location: "medellin",
            state: true,
            rooms: [
                {
                    id: 1,
                    type: "room",
                    hotelId: 1,
                    baseCost: 120000,
                    tax: 50000,
                    typeRoom: 2,
                    location: "medellin",
                    state: true,
                },
                {
                    id: 2,
                    type: "room",
                    hotelId: 1,
                    baseCost: 80000,
                    tax: 50000,
                    typeRoom: 1,
                    location: "medellin",
                    state: true,
                }
            ]
        },
        {
            id: 2,
            type: "hotel",
            name: "Hotel Bogotá",
            location: "bogota",
            state: true,
            rooms: []
        }
    ]);
    const [rooms, setRooms] = useState<Room[]>([
        {
            id: 1,
            type: "room",
            hotelId: 1,
            baseCost: 120000,
            tax: 50000,
            typeRoom: 2,
            location: "medellin",
            state: true,
        },
        {
            id: 2,
            type: "room",
            hotelId: 1,
            baseCost: 80000,
            tax: 50000,
            typeRoom: 1,
            location: "medellin",
            state: true,
        }
    ]);

    // HOTELS //
    const createHotels = async (hotel: Omit<Hotel, 'id' | 'type'>) => {
        try {
            setLoading(true);
            const newHotel = await HotelService.createHotels(hotel);
            setHotels(prevHotels => [...prevHotels, newHotel]);
        } catch (error) {
            console.error("Error al crear el hotel:", error);
        } finally {
            setLoading(false);
        }
    };

    const deleteHotel = async (id: number) => {
        try {
            setLoading(true);
            await HotelService.deleteHotels(id);
            const updateHotels: Hotel[] = await HotelService.getHotels();
            setHotels(updateHotels);
        } catch (error) {
            console.error("Error al eliminar el hotel:", error);
        }   finally {
            setLoading(false);
        }
    };

    const loadHotels = async () => {
        try {
            setLoading(true);
            const data = await HotelService.getHotels();
            setHotels(data);
        } catch (error) {
            console.error("Error al cargar los hoteles:", error);
        } finally {
            setLoading(false);
        }
    };

    const disableHotel = async (id: number, state: boolean) => {
        try {
            setLoading(true);
            await HotelService.stateHotel(id, state);
            const updateHotels: Hotel[] = await HotelService.getHotels();
            setHotels(updateHotels);
        } catch (error) {
            console.error("Error al deshabilitar el hotel:", error);
        } finally {
            setLoading(false);
        }
    };

    const updateHotel = async (hotel: Partial<Hotel>) => {
        setLoading(true);
        try {
            await HotelService.updateHotels(hotel);
            const updateHotels: Hotel[] = await HotelService.getHotels();
            setHotels(updateHotels);
        } catch (error) {
            console.error("Error al actualizar el hotel:", error);
        } finally {
            setLoading(false);
        }
    };

    // ROOMS //

    const disableRoom = async (id: number, state: boolean) => {
        try {
            setLoading(true);
            await HotelService.stateRoom(id, state);
            setHotels(prevHotels => prevHotels.map(h => ({
                ...h,
                rooms: h.rooms.map((r: Room) => r.id === id ? { ...r, state } : r)
            })));
        } catch (error) {
            console.error("Error al deshabilitar la habitación:", error);
        } finally {
            setLoading(false);
        }
    };

    const loadRooms = async (roomType: string) => {
        try {
            setLoading(true);
            const data = await HotelService.getRooms(roomType);
            setRooms(data);
        } catch (error) {
            console.error("Error al cargar las habitaciones:", error);
        } finally {
            setLoading(false);
        }
    };

    const createRoom = async (room: Omit<Room, 'id' | 'type'>) => {
        try {
            setLoading(true);
            const newRoom = await HotelService.createRooms(room);
            setRooms(prevRooms => [...prevRooms, newRoom]);
        } catch (error) {
            console.error("Error al crear la habitación:", error);
        } finally {
            setLoading(false);
        }
    };

    const updateRoom = async (room: Partial<Room>) => {
        setLoading(true);
        try {
            await HotelService.updateRooms(room);
            const updatedRooms = await HotelService.getRooms(room.type || "");
            setRooms(updatedRooms);
        } catch (error) {
            console.error("Error al actualizar la habitación:", error);
        } finally {
            setLoading(false);
        }
    };

    const deleteRoom = async (id: number) => {
        try {
            setLoading(true);
            await HotelService.deleteRooms(id);
            setRooms(prevRooms => prevRooms.filter(r => r.id !== id));
        } catch (error) {
            console.error("Error al eliminar la habitación:", error);
        } finally {
            setLoading(false);
        }
    };

    return { 
        hotels, 
        rooms,
        loading,
        createHotels, 
        deleteHotel, 
        loadHotels, 
        disableHotel, 
        updateHotel, 
        disableRoom, 
        loadRooms, 
        createRoom, 
        updateRoom, 
        deleteRoom
    };
}