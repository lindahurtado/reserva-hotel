export interface Hotel {
    id: number;
    type: string;
    name: string;
    location: string;
    state: boolean;
    rooms: Room[];
}

export interface Room {
    id: number;
    type: string;
    hotelId: number;
    baseCost: number;
    tax: number;
    typeRoom: number;
    location: string;
    state: boolean;
}

export interface Booking {
    id: number;
    type: string;
    roomId: number;
    hotelId: number;
    guests: Guest[];
    checkInDate: string;
    checkOutDate: string;
    totalPrice: number;
}

export interface Guest {
    numberDocument: number;
    type: string;
    name: string;
    birthDate: string;
    gender: string;
    typeDocument: string;
    email: string;
    phone: number;
}