<?php

namespace App\Http\Controllers;

use App\Models\Booking;
use App\Models\Room;
use Illuminate\Http\Request;

class BookingController extends Controller
{
    /**
     * Get user bookings or all bookings.
     */
    public function index()
    {
        $user = auth('api')->user();
        if ($user) {
            return response()->json(
                Booking::with(['hotel', 'room'])
                    ->where('email', $user->email)
                    ->latest()
                    ->get()
            );
        }

        return response()->json(Booking::with(['hotel', 'room'])->latest()->get());
    }

    /**
     * Store a new booking.
     */
    public function store(Request $request)
    {
        $user = auth('api')->user();

        $validated = $request->validate([
            'hotel_id' => 'nullable|integer',
            'hotel_name' => 'required|string',
            'room_id' => 'nullable|integer|exists:rooms,id',
            'room_type' => 'nullable|string',
            'name' => 'nullable|string',
            'email' => 'nullable|email',
            'check_in' => 'required|date',
            'check_out' => 'required|date|after_or_equal:check_in',
            'total_price' => 'required|numeric',
        ]);

        $validated['name'] = $validated['name'] ?? $user?->name ?? 'Guest User';
        $validated['email'] = $validated['email'] ?? $user?->email ?? 'guest@example.com';
        $validated['status'] = 'confirmed';

        if (!empty($validated['room_id']) && empty($validated['room_type'])) {
            $room = Room::find($validated['room_id']);
            if ($room) {
                $validated['room_type'] = $room->type;
            }
        }

        $booking = Booking::create($validated);

        return response()->json([
            'message' => 'Booking confirmed successfully!',
            'booking' => $booking->load(['hotel', 'room'])
        ], 201);
    }

    /**
     * Cancel an existing booking.
     */
    public function cancel($id)
    {
        $user = auth('api')->user();
        $booking = Booking::findOrFail($id);

        // Ensure user can only cancel their own booking
        if ($user && $booking->email !== $user->email) {
            return response()->json(['error' => 'Unauthorized to cancel this booking.'], 403);
        }

        $booking->update(['status' => 'cancelled']);

        return response()->json([
            'message' => 'Booking cancelled successfully.',
            'booking' => $booking
        ], 200);
    }
}