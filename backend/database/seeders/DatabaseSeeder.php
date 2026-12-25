<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use App\Models\Hotel;
use App\Models\Booking;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // 1. Seed Hotels
        $this->call([
            HotelSeeder::class,
        ]);

        // 2. Create Default Admin User
        $admin = User::updateOrCreate(
            ['email' => 'admin@luxestay.com'],
            [
                'name'     => 'LuxeStay Admin',
                'password' => Hash::make('admin123'),
                'role'     => 'admin',
            ]
        );

        // 3. Create Default Customer User for testing
        $customer = User::updateOrCreate(
            ['email' => 'customer@luxestay.com'],
            [
                'name'     => 'Aarav Sharma',
                'password' => Hash::make('password123'),
                'role'     => 'customer',
            ]
        );

        // 4. Seed Sample Bookings if none exist
        if (Booking::count() === 0) {
            $hotels = Hotel::take(3)->get();
            if ($hotels->count() >= 3) {
                Booking::create([
                    'user_id'     => $customer->id,
                    'hotel_id'    => $hotels[0]->id,
                    'hotel_name'  => $hotels[0]->name,
                    'room_id'     => 1,
                    'room_type'   => 'Deluxe Ocean View Suite',
                    'name'        => $customer->name,
                    'email'       => $customer->email,
                    'check_in'    => now()->addDays(2)->format('Y-m-d'),
                    'check_out'   => now()->addDays(5)->format('Y-m-d'),
                    'total_price' => $hotels[0]->price_per_night * 3,
                    'status'      => 'confirmed',
                ]);

                Booking::create([
                    'user_id'     => $customer->id,
                    'hotel_id'    => $hotels[1]->id,
                    'hotel_name'  => $hotels[1]->name,
                    'room_id'     => 2,
                    'room_type'   => 'Executive Heritage Villa',
                    'name'        => $customer->name,
                    'email'       => $customer->email,
                    'check_in'    => now()->subDays(10)->format('Y-m-d'),
                    'check_out'   => now()->subDays(7)->format('Y-m-d'),
                    'total_price' => $hotels[1]->price_per_night * 3,
                    'status'      => 'completed',
                ]);

                Booking::create([
                    'user_id'     => $customer->id,
                    'hotel_id'    => $hotels[2]->id,
                    'hotel_name'  => $hotels[2]->name,
                    'room_id'     => 1,
                    'room_type'   => 'Royal Presidential Suite',
                    'name'        => $customer->name,
                    'email'       => $customer->email,
                    'check_in'    => now()->addDays(12)->format('Y-m-d'),
                    'check_out'   => now()->addDays(14)->format('Y-m-d'),
                    'total_price' => $hotels[2]->price_per_night * 2,
                    'status'      => 'confirmed',
                ]);
            }
        }
    }
}
