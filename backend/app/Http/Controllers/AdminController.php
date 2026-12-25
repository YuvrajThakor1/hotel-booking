<?php

namespace App\Http\Controllers;

use App\Models\Hotel;
use App\Models\Booking;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\DB;

class AdminController extends Controller
{
    /**
     * Get platform-wide overview statistics.
     */
    public function stats()
    {
        $totalRevenue = Booking::where('status', '!=', 'cancelled')->sum('total_price');
        $totalBookings = Booking::count();
        $confirmedBookings = Booking::where('status', 'confirmed')->count();
        $cancelledBookings = Booking::where('status', 'cancelled')->count();
        $completedBookings = Booking::where('status', 'completed')->count();
        $totalHotels = Hotel::count();
        $totalUsers = User::count();

        $recentBookings = Booking::with(['user:id,name,email', 'hotel:id,name,location'])
            ->latest()
            ->take(8)
            ->get();

        // Calculate hotel distribution
        $hotelsWithCount = Hotel::withCount('bookings')
            ->orderBy('bookings_count', 'desc')
            ->take(5)
            ->get(['id', 'name', 'location', 'price_per_night', 'rating']);

        return response()->json([
            'metrics' => [
                'total_revenue'      => (int) $totalRevenue,
                'total_bookings'     => $totalBookings,
                'confirmed_bookings' => $confirmedBookings,
                'cancelled_bookings' => $cancelledBookings,
                'completed_bookings' => $completedBookings,
                'total_hotels'       => $totalHotels,
                'total_users'        => $totalUsers,
            ],
            'recent_bookings' => $recentBookings,
            'top_hotels'      => $hotelsWithCount,
        ]);
    }

    /**
     * List all hotels with booking counts.
     */
    public function hotels(Request $request)
    {
        $query = Hotel::withCount('bookings');

        if ($request->filled('search')) {
            $search = $request->input('search');
            $query->where('name', 'LIKE', "%{$search}%")
                  ->orWhere('location', 'LIKE', "%{$search}%");
        }

        $hotels = $query->latest()->get();

        return response()->json($hotels);
    }

    /**
     * Create a new hotel.
     */
    public function storeHotel(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'name'            => 'required|string|max:255',
            'location'        => 'required|string|max:255',
            'description'     => 'required|string',
            'price_per_night' => 'required|numeric|min:0',
            'rating'          => 'nullable|numeric|min:0|max:5',
            'reviews'         => 'nullable|integer|min:0',
            'image'           => 'required|string|url',
            'amenities'       => 'nullable|array',
            'rooms'           => 'nullable|array',
        ]);

        if ($validator->fails()) {
            return response()->json(['error' => $validator->errors()->first(), 'errors' => $validator->errors()], 422);
        }

        $hotel = Hotel::create([
            'name'            => $request->name,
            'location'        => $request->location,
            'description'     => $request->description,
            'price_per_night' => (int) $request->price_per_night,
            'rating'          => $request->rating ?? 4.5,
            'reviews'         => $request->reviews ?? 0,
            'image'           => $request->image,
            'amenities'       => $request->amenities ?? ['Free Wi-Fi', 'Swimming Pool', 'Spa & Wellness', 'Fine Dining Restaurant'],
            'rooms'           => $request->rooms ?? [
                [
                    'id'          => 1,
                    'type'        => 'Deluxe King Room',
                    'price'       => (int) $request->price_per_night,
                    'description' => 'Spacious room with king-size bed and city view',
                    'capacity'    => '2 Adults',
                ]
            ],
        ]);

        return response()->json([
            'message' => 'Hotel created successfully!',
            'hotel'   => $hotel,
        ], 201);
    }

    /**
     * Update an existing hotel.
     */
    public function updateHotel(Request $request, $id)
    {
        $hotel = Hotel::find($id);

        if (! $hotel) {
            return response()->json(['error' => 'Hotel not found'], 404);
        }

        $validator = Validator::make($request->all(), [
            'name'            => 'sometimes|required|string|max:255',
            'location'        => 'sometimes|required|string|max:255',
            'description'     => 'sometimes|required|string',
            'price_per_night' => 'sometimes|required|numeric|min:0',
            'rating'          => 'nullable|numeric|min:0|max:5',
            'reviews'         => 'nullable|integer|min:0',
            'image'           => 'sometimes|required|string|url',
            'amenities'       => 'nullable|array',
            'rooms'           => 'nullable|array',
        ]);

        if ($validator->fails()) {
            return response()->json(['error' => $validator->errors()->first(), 'errors' => $validator->errors()], 422);
        }

        $hotel->update($request->only([
            'name',
            'location',
            'description',
            'price_per_night',
            'rating',
            'reviews',
            'image',
            'amenities',
            'rooms',
        ]));

        return response()->json([
            'message' => 'Hotel updated successfully!',
            'hotel'   => $hotel,
        ]);
    }

    /**
     * Delete a hotel.
     */
    public function deleteHotel($id)
    {
        $hotel = Hotel::find($id);

        if (! $hotel) {
            return response()->json(['error' => 'Hotel not found'], 404);
        }

        $hotel->delete();

        return response()->json(['message' => 'Hotel deleted successfully']);
    }

    /**
     * Get all bookings across the platform.
     */
    public function bookings(Request $request)
    {
        $query = Booking::with(['user:id,name,email', 'hotel:id,name,location']);

        if ($request->filled('status') && $request->status !== 'all') {
            $query->where('status', $request->status);
        }

        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('hotel_name', 'LIKE', "%{$search}%")
                  ->orWhere('name', 'LIKE', "%{$search}%")
                  ->orWhere('email', 'LIKE', "%{$search}%");
            });
        }

        $bookings = $query->latest()->get();

        return response()->json($bookings);
    }

    /**
     * Update a booking status.
     */
    public function updateBookingStatus(Request $request, $id)
    {
        $validator = Validator::make($request->all(), [
            'status' => 'required|in:confirmed,cancelled,completed',
        ]);

        if ($validator->fails()) {
            return response()->json(['error' => $validator->errors()->first()], 422);
        }

        $booking = Booking::find($id);

        if (! $booking) {
            return response()->json(['error' => 'Booking not found'], 404);
        }

        $booking->update(['status' => $request->status]);

        return response()->json([
            'message' => 'Booking status updated successfully',
            'booking' => $booking,
        ]);
    }

    /**
     * List all registered users with their bookings count.
     */
    public function users(Request $request)
    {
        $query = User::withCount('bookings');

        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('name', 'LIKE', "%{$search}%")
                  ->orWhere('email', 'LIKE', "%{$search}%");
            });
        }

        $users = $query->latest()->get();

        return response()->json($users);
    }

    /**
     * Toggle or update user role.
     */
    public function updateUserRole(Request $request, $id)
    {
        $validator = Validator::make($request->all(), [
            'role' => 'required|in:customer,admin',
        ]);

        if ($validator->fails()) {
            return response()->json(['error' => $validator->errors()->first()], 422);
        }

        $user = User::find($id);

        if (! $user) {
            return response()->json(['error' => 'User not found'], 404);
        }

        $user->update(['role' => $request->role]);

        return response()->json([
            'message' => 'User role updated successfully',
            'user'    => $user,
        ]);
    }
}
