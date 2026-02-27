import type { Hotel, Room, Booking, Guest } from "../models/hotelModel";

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
const TYPE_HOTEL = "hotel";
const TYPE_ROOM = "room";
const TYPE_BOOKING = "booking";
const TYPE_GUEST = "guest";

const numberRandom = () => Math.floor(Math.random() * 1000);

export const HotelService = {

    // CRUD Hotels //

    getHotels: async (): Promise<Hotel[]> => {
        await delay(500);
        const data = localStorage.getItem(TYPE_HOTEL);
        return data ? JSON.parse(data) : [];
    },

    createHotels: async (hotel: Omit<Hotel, 'id' | 'type'>): Promise<Hotel> => {
        await delay(500);
        const hotels = await HotelService.getHotels();
        const newHotel = {
            id: numberRandom(),
            type: TYPE_HOTEL,
            ...hotel,
        }
        hotels.push(newHotel);
        localStorage.setItem(TYPE_HOTEL, JSON.stringify(hotels));
        return newHotel;
    },

    updateHotels: async (hotel: Partial<Hotel>): Promise<void> => {
        await delay(200);
        const hotels = await HotelService.getHotels();
        const index = hotels.findIndex(h => h.id === hotel.id);
        const updateHotel = hotels.map(h => h.id === index ? { ...h, ...hotel } : h);
        localStorage.setItem(TYPE_HOTEL, JSON.stringify(updateHotel));
    },

    deleteHotels: async (hotelId: number): Promise<void> => {
        await delay(200);
        const hotels = await HotelService.getHotels();
        const deleteHotel = hotels.filter(h => h.id !== hotelId);
        localStorage.setItem(TYPE_HOTEL, JSON.stringify(deleteHotel));
    },

    // CRUD Rooms //

    getRooms: async (hotelType: string): Promise<Room[]> => {
        await delay(500);
        const data = localStorage.getItem(TYPE_ROOM);
        const allRooms: Room[] = data ? JSON.parse(data) : [];
        return allRooms.filter((r: Room) => r.type === hotelType);
    },

    createRooms: async (room: Omit<Room, 'id' | 'type'>): Promise<Room> => {
        await delay(500);
        const data = localStorage.getItem(TYPE_ROOM);
        const rooms = data ? JSON.parse(data) : [];
        const newRoom = {
            id: numberRandom(),
            type: TYPE_ROOM,
            ...room
        }
        rooms.push(newRoom);
        localStorage.setItem(TYPE_ROOM, JSON.stringify(rooms));
        return newRoom;
    },

    updateRooms: async (room: Partial<Room>): Promise<void> => {
        await delay(200);
        const rooms = await HotelService.getRooms(TYPE_ROOM);
        const index = rooms.findIndex(r => r.id === room.id);
        const updateRoom = rooms.map(r => r.id === index ? { ...r, ...room } : r);
        localStorage.setItem(TYPE_ROOM, JSON.stringify(updateRoom));
    },  

    deleteRooms: async (roomId: number): Promise<void> => {
        await delay(200);
        const rooms = await HotelService.getRooms(TYPE_ROOM);
        const deleteRoom = rooms.filter(r => r.id !== roomId);
        localStorage.setItem(TYPE_ROOM, JSON.stringify(deleteRoom));
    },

     // CRUD Bookings //

    getBookings: async (): Promise<Booking[]> => {
        await delay(500);
        const data = localStorage.getItem(TYPE_BOOKING);
        return data ? JSON.parse(data) : [];
    },

    createBookings: async (booking: Omit<Booking, 'id' | 'type'>): Promise<void> => {
        await delay(500);
        const data = localStorage.getItem(TYPE_BOOKING);
        const bookings = data ? JSON.parse(data) : [];
        const newBooking = {
            id: numberRandom(),
            type: TYPE_BOOKING,
            ...booking
        }
        bookings.push(newBooking);
        localStorage.setItem(TYPE_BOOKING, JSON.stringify(bookings));
    },     
    
    updateBookings: async (booking: Partial<Booking>): Promise<void> => {
        await delay(200);
        const bookings = await HotelService.getBookings();
        const index = bookings.findIndex(b => b.id === booking.id);
        const updateBooking = bookings.map(b => b.id === index ? { ...b, ...booking } : b);
        localStorage.setItem(TYPE_BOOKING, JSON.stringify(updateBooking));
    },

    deleteBookings: async (bookingId: number): Promise<void> => {
        await delay(200);
        const bookings = await HotelService.getBookings();
        const deleteBooking = bookings.filter(b => b.id !== bookingId);
        localStorage.setItem(TYPE_BOOKING, JSON.stringify(deleteBooking));
    },

    // CRUD Guests //

    getGuests: async (): Promise<Guest[]> => {
        await delay(500);
        const data = localStorage.getItem(TYPE_GUEST);
        const guest = data ? JSON.parse(data) : [];
        return guest;
    },

    createGuests: async (guest: Omit<Guest, 'type'>): Promise<void> => {
        await delay(500);
        const data = localStorage.getItem(TYPE_GUEST);
        const guests = data ? JSON.parse(data) : [];
        const newBooking = {
            type: TYPE_GUEST,
            guest
        }
        guests.push(newBooking);
        localStorage.setItem(TYPE_GUEST, JSON.stringify(guests));
    },

    updateGuests: async (guest: Partial<Guest>): Promise<void> => {
        await delay(200);
        const guests = await HotelService.getGuests();
        const index = guests.findIndex(g => g.numberDocument === guest.numberDocument);
        const updateGuest = guests.map(g => g.numberDocument === index ? { ...g, ...guest } : g);
        localStorage.setItem(TYPE_GUEST, JSON.stringify(updateGuest));
    },

    deleteGuests: async (numberDocument: number): Promise<void> => {
        await delay(200);
        const guests = await HotelService.getGuests();
        const deleteGuest = guests.filter(g => g.numberDocument !== numberDocument);
        localStorage.setItem(TYPE_GUEST, JSON.stringify(deleteGuest));
    },

    // STATES //
    stateHotel: async (hotelId: number, state: boolean): Promise<void> => {
        await delay(200);
        const hotels = await HotelService.getHotels();
        const updateHotel = hotels.map(h => h.id === hotelId ? { ...h, state } : h);
        localStorage.setItem(TYPE_HOTEL, JSON.stringify(updateHotel));
    },

    stateRoom: async (roomId: number, state: boolean): Promise<void> => {
        await delay(200);
        const rooms = await HotelService.getRooms(TYPE_ROOM);
        const updateRoom = rooms.map(r => r.id === roomId ? { ...r, state } : r);
        localStorage.setItem(TYPE_ROOM, JSON.stringify(updateRoom));
    },
}