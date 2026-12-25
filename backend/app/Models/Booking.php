<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Booking extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'hotel_id',
        'hotel_name',
        'room_id',
        'room_type',
        'name',
        'email',
        'check_in',
        'check_out',
        'total_price',
        'status',
        'payment_status',
        'payment_method',
        'transaction_id',
    ];

    protected $casts = [
        'check_in'    => 'date:Y-m-d',
        'check_out'   => 'date:Y-m-d',
        'total_price' => 'integer',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function hotel()
    {
        return $this->belongsTo(Hotel::class);
    }
}
