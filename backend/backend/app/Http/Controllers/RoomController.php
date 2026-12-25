<?php

namespace App\Http\Controllers;

use App\Models\Room;
use Illuminate\Http\Request;

class RoomController extends Controller
{
    // Rooms list
    public function index()
    {
        return response()->json(Room::with('hotel')->get(), 200);
    }

    // Room create karna
    public function store(Request $request)
    {
        $validated = $request->validate([
            'hotel_id' => 'required|exists:hotels,id',
            'room_number' => 'required|string',
            'type' => 'required|string',
            'price_per_night' => 'required|numeric',
            'capacity' => 'required|integer',
            'status' => 'in:available,booked,maintenance'
        ]);

        $room = Room::create($validated);
        return response()->json($room, 201);
    }

    // Single room detail
    public function show($id)
    {
        $room = Room::with('hotel')->findOrFail($id);
        return response()->json($room, 200);
    }
}