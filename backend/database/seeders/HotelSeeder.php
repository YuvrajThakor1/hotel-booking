<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Hotel;

class HotelSeeder extends Seeder
{
    public function run(): void
    {
        $hotels = [
            [
                'name' => 'Grand Palace Resort',
                'location' => 'Goa, India',
                'description' => 'Experience unmatched opulence by the Arabian Sea. Grand Palace Resort offers direct beachfront access, infinity pools, Michelin-inspired dining, and signature spa treatments tailored for ultimate luxury seekers.',
                'price_per_night' => 3500,
                'rating' => 4.8,
                'reviews' => 142,
                'image' => 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&auto=format&fit=crop&q=80',
                'amenities' => ['Private Beach', 'Infinity Pool', 'Free High-Speed WiFi', 'Spa & Wellness', 'Free Breakfast', '24/7 Butler Service'],
                'rooms' => [
                    ['id' => 101, 'type' => 'Deluxe Ocean View', 'price' => 3500, 'capacity' => '2 Adults', 'bed' => '1 King Bed'],
                    ['id' => 102, 'type' => 'Executive Beach Suite', 'price' => 5200, 'capacity' => '3 Adults', 'bed' => '1 King Bed + 1 Sofa Bed'],
                    ['id' => 103, 'type' => 'Presidential Villa', 'price' => 8500, 'capacity' => '4 Adults', 'bed' => '2 King Beds + Private Pool']
                ]
            ],
            [
                'name' => 'Mountain View Villa',
                'location' => 'Manali, India',
                'description' => 'Surrounded by snow-capped Himalayan peaks and pine forests, Mountain View Villa offers a peaceful haven with heated rooms, wooden chalets, bonfires, and mountain trekking guides.',
                'price_per_night' => 2800,
                'rating' => 4.9,
                'reviews' => 98,
                'image' => 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&auto=format&fit=crop&q=80',
                'amenities' => ['Himalayan View', 'Room Heating', 'Campfire & BBQ', 'Organic Dining', 'Free Parking', 'Nature Tours'],
                'rooms' => [
                    ['id' => 201, 'type' => 'Pine Chalet', 'price' => 2800, 'capacity' => '2 Adults', 'bed' => '1 Queen Bed'],
                    ['id' => 202, 'type' => 'Himalayan Penthouse', 'price' => 4200, 'capacity' => '3 Adults', 'bed' => '1 King Bed + Balcony']
                ]
            ],
            [
                'name' => 'City Comfort Stay',
                'location' => 'Mumbai, India',
                'description' => 'Located in the vibrant financial hub, City Comfort Stay offers business travelers and modern tourists fast transit connectivity, ergonomic workspaces, fitness centers, and rooftop dining.',
                'price_per_night' => 2200,
                'rating' => 4.4,
                'reviews' => 215,
                'image' => 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1200&auto=format&fit=crop&q=80',
                'amenities' => ['Metro Connectivity', '24/7 Room Service', 'Gym & Sauna', 'Co-working Space', 'Buffet Breakfast'],
                'rooms' => [
                    ['id' => 301, 'type' => 'Standard Corporate', 'price' => 2200, 'capacity' => '1-2 Adults', 'bed' => '1 Queen Bed'],
                    ['id' => 302, 'type' => 'Executive Skyline Room', 'price' => 3400, 'capacity' => '2 Adults', 'bed' => '1 King Bed']
                ]
            ],
            [
                'name' => 'Lakefront Heritage Hotel',
                'location' => 'Udaipur, India',
                'description' => 'A restored royal palace perched on the tranquil shores of Lake Pichola. Immerse yourself in Mewari architecture, royal boat rides, authentic Rajasthani gastronomy, and timeless regal charm.',
                'price_per_night' => 4500,
                'rating' => 4.9,
                'reviews' => 184,
                'image' => 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1200&auto=format&fit=crop&q=80',
                'amenities' => ['Lake Pichola View', 'Royal Boat Ride', 'Heritage Architecture', 'Fine Dining', 'Swimming Pool', 'Folk Performances'],
                'rooms' => [
                    ['id' => 401, 'type' => 'Royal Heritage Room', 'price' => 4500, 'capacity' => '2 Adults', 'bed' => '1 King Bed'],
                    ['id' => 402, 'type' => 'Maharaja Lake Suite', 'price' => 7500, 'capacity' => '2-3 Adults', 'bed' => '1 King Bed + Private Balcony']
                ]
            ],
            [
                'name' => 'Green Valley Eco Retreat',
                'location' => 'Munnar, Kerala',
                'description' => 'Nestled amidst lush tea estates and mist-covered valleys, Green Valley Eco Retreat provides serene cottages, tea-tasting sessions, birdwatching, and Ayurvedic wellness treatments.',
                'price_per_night' => 3100,
                'rating' => 4.7,
                'reviews' => 112,
                'image' => 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1200&auto=format&fit=crop&q=80',
                'amenities' => ['Tea Garden View', 'Ayurvedic Spa', 'Hiking Trails', 'Eco-friendly Villas', 'Plantation Tours'],
                'rooms' => [
                    ['id' => 501, 'type' => 'Valley View Cottage', 'price' => 3100, 'capacity' => '2 Adults', 'bed' => '1 King Bed'],
                    ['id' => 502, 'type' => 'Tea Planter Suite', 'price' => 4800, 'capacity' => '3 Adults', 'bed' => '1 King Bed + Garden']
                ]
            ],
            [
                'name' => 'The Imperial Oasis Resort',
                'location' => 'Jaipur, Rajasthan',
                'description' => 'Experience authentic Rajput hospitality in an ornate palace-style oasis featuring private courtyards, marble swimming pools, peacocks in landscaped gardens, and royal dining.',
                'price_per_night' => 4900,
                'rating' => 4.9,
                'reviews' => 167,
                'image' => 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&auto=format&fit=crop&q=80',
                'amenities' => ['Palace Courtyard', 'Royal Dining', 'Swimming Pool', 'Puppet Shows', 'Free Airport Shuttle'],
                'rooms' => [
                    ['id' => 601, 'type' => 'Royal Pavilion Room', 'price' => 4900, 'capacity' => '2 Adults', 'bed' => '1 King Bed'],
                    ['id' => 602, 'type' => 'Imperial Maharaja Suite', 'price' => 8900, 'capacity' => '4 Adults', 'bed' => '2 King Beds + Jacuzzi']
                ]
            ]
        ];

        foreach ($hotels as $hotel) {
            Hotel::create($hotel);
        }
    }
}
