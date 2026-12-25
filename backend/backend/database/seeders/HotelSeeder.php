<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Hotel;
use App\Models\Room;

class HotelSeeder extends Seeder
{
    public function run(): void
    {
        // Hotel 1
        $hotel1 = Hotel::updateOrCreate(
            ['name' => 'Grand Palace Resort'],
            [
                'location' => 'Goa, India',
                'price' => 3500,
                'rating' => 4.8,
                'image' => 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&auto=format&fit=crop&q=80'
            ]
        );

        Room::updateOrCreate(
            ['hotel_id' => $hotel1->id, 'room_number' => '101'],
            ['type' => 'Deluxe Sea View Room', 'price_per_night' => 3500, 'capacity' => 2, 'status' => 'available']
        );
        Room::updateOrCreate(
            ['hotel_id' => $hotel1->id, 'room_number' => '102'],
            ['type' => 'Royal Heritage Suite', 'price_per_night' => 5800, 'capacity' => 4, 'status' => 'available']
        );
        Room::updateOrCreate(
            ['hotel_id' => $hotel1->id, 'room_number' => '103'],
            ['type' => 'Standard Garden View', 'price_per_night' => 2600, 'capacity' => 2, 'status' => 'available']
        );

        // Hotel 2
        $hotel2 = Hotel::updateOrCreate(
            ['name' => 'Mountain View Villa'],
            [
                'location' => 'Manali, India',
                'price' => 2800,
                'rating' => 4.9,
                'image' => 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&auto=format&fit=crop&q=80'
            ]
        );

        Room::updateOrCreate(
            ['hotel_id' => $hotel2->id, 'room_number' => '201'],
            ['type' => 'Alpine Wooden Cottage', 'price_per_night' => 2800, 'capacity' => 2, 'status' => 'available']
        );
        Room::updateOrCreate(
            ['hotel_id' => $hotel2->id, 'room_number' => '202'],
            ['type' => 'Snow Peak Luxury Suite', 'price_per_night' => 4600, 'capacity' => 4, 'status' => 'available']
        );
        Room::updateOrCreate(
            ['hotel_id' => $hotel2->id, 'room_number' => '203'],
            ['type' => 'Cozy Studio Room', 'price_per_night' => 2100, 'capacity' => 2, 'status' => 'available']
        );

        // Hotel 3
        $hotel3 = Hotel::updateOrCreate(
            ['name' => 'City Comfort Stay'],
            [
                'location' => 'Mumbai, India',
                'price' => 2200,
                'rating' => 4.4,
                'image' => 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=600&auto=format&fit=crop&q=80'
            ]
        );

        Room::updateOrCreate(
            ['hotel_id' => $hotel3->id, 'room_number' => '301'],
            ['type' => 'Executive Business Room', 'price_per_night' => 2200, 'capacity' => 2, 'status' => 'available']
        );
        Room::updateOrCreate(
            ['hotel_id' => $hotel3->id, 'room_number' => '302'],
            ['type' => 'Skyline Luxury Suite', 'price_per_night' => 4200, 'capacity' => 3, 'status' => 'available']
        );

        // Hotel 4
        $hotel4 = Hotel::updateOrCreate(
            ['name' => 'Lakefront Heritage Palace'],
            [
                'location' => 'Udaipur, India',
                'price' => 4500,
                'rating' => 4.9,
                'image' => 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600&auto=format&fit=crop&q=80'
            ]
        );

        Room::updateOrCreate(
            ['hotel_id' => $hotel4->id, 'room_number' => '401'],
            ['type' => 'Maharaja Lake View Suite', 'price_per_night' => 7500, 'capacity' => 4, 'status' => 'available']
        );
        Room::updateOrCreate(
            ['hotel_id' => $hotel4->id, 'room_number' => '402'],
            ['type' => 'Heritage Deluxe Room', 'price_per_night' => 4500, 'capacity' => 2, 'status' => 'available']
        );
    }
}