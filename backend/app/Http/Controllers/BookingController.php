<?php

namespace App\Http\Controllers;

use App\Models\Booking;
use Illuminate\Http\Request;

class BookingController extends Controller
{
    /**
     * Display a listing of bookings for the authenticated user.
     */
    public function index()
    {
        $user = auth('api')->user();

        if (! $user) {
            return response()->json(['error' => 'Unauthorized'], 401);
        }

        $bookings = Booking::where('email', $user->email)
            ->orWhere('user_id', $user->id)
            ->latest()
            ->get();

        return response()->json($bookings);
    }

    /**
     * Store a newly created booking in storage.
     */
    public function store(Request $request)
    {
        $user = auth('api')->user();

        if (! $user) {
            return response()->json(['error' => 'Unauthorized'], 401);
        }

        $validated = $request->validate([
            'hotel_id'       => 'nullable|integer',
            'hotel_name'     => 'required|string',
            'room_id'        => 'nullable|integer',
            'room_type'      => 'nullable|string',
            'check_in'       => 'required|date',
            'check_out'      => 'required|date',
            'total_price'    => 'required|numeric',
            'payment_method' => 'nullable|string',
            'payment_status' => 'nullable|string',
            'transaction_id' => 'nullable|string',
        ]);

        $paymentMethod = $validated['payment_method'] ?? 'Credit Card';
        $paymentStatus = $validated['payment_status'] ?? ($paymentMethod === 'Pay at Hotel' ? 'pending' : 'paid');
        $transactionId = $validated['transaction_id'] ?? ('TXN_' . strtoupper(uniqid()) . rand(100, 999));

        $booking = Booking::create([
            'user_id'        => $user->id,
            'hotel_id'       => $validated['hotel_id'] ?? null,
            'hotel_name'     => $validated['hotel_name'],
            'room_id'        => $validated['room_id'] ?? null,
            'room_type'      => $validated['room_type'] ?? 'Standard Room',
            'name'           => $user->name,
            'email'          => $user->email,
            'check_in'       => $validated['check_in'],
            'check_out'      => $validated['check_out'],
            'total_price'    => (int) $validated['total_price'],
            'status'         => 'confirmed',
            'payment_status' => $paymentStatus,
            'payment_method' => $paymentMethod,
            'transaction_id' => $transactionId,
        ]);

        return response()->json([
            'message' => 'Booking and payment processed successfully!',
            'booking' => $booking,
        ], 201);
    }

    /**
     * Cancel an existing booking.
     */
    public function cancel($id)
    {
        $user = auth('api')->user();

        if (! $user) {
            return response()->json(['error' => 'Unauthorized'], 401);
        }

        $booking = Booking::where('id', $id)
            ->where(function ($q) use ($user) {
                $q->where('user_id', $user->id)
                  ->orWhere('email', $user->email);
            })
            ->first();

        if (! $booking) {
            return response()->json(['message' => 'Booking not found or unauthorized'], 404);
        }

        $booking->update(['status' => 'cancelled']);

        return response()->json([
            'message' => 'Booking cancelled successfully',
            'booking' => $booking,
        ]);
    }
}