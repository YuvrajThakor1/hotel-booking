<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Hotel extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'location',
        'description',
        'price_per_night',
        'rating',
        'reviews',
        'image',
        'amenities',
        'rooms'
    ];

    protected $casts = [
        'amenities' => 'array',
        'rooms'     => 'array',
        'price_per_night' => 'integer',
        'rating'    => 'float',
        'reviews'   => 'integer',
    ];

    public function bookings()
    {
        return $this->hasMany(Booking::class);
    }
}
