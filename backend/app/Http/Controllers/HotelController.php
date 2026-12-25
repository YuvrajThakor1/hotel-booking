<?php

namespace App\Http\Controllers;

use App\Models\Hotel;
use Illuminate\Http\Request;

class HotelController extends Controller
{
    /**
     * Display a listing of hotels with search and filter.
     */
    public function index(Request $request)
    {
        $query = Hotel::query();

        if ($request->filled('search')) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('name', 'LIKE', "%{$search}%")
                  ->orWhere('location', 'LIKE', "%{$search}%");
            });
        }

        if ($request->filled('max_price')) {
            $query->where('price_per_night', '<=', (int) $request->input('max_price'));
        }

        $hotels = $query->orderBy('rating', 'desc')->get();

        return response()->json($hotels);
    }

    /**
     * Display details of a specific hotel.
     */
    public function show($id)
    {
        $hotel = Hotel::find($id);

        if (! $hotel) {
            return response()->json(['message' => 'Hotel not found'], 404);
        }

        return response()->json($hotel);
    }
}
