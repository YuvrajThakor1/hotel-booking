<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\HotelController;
use App\Http\Controllers\BookingController;
use App\Http\Controllers\AdminController;

// Public Routes (Hotels browsing & Auth)
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);
Route::get('/hotels', [HotelController::class, 'index']);
Route::get('/hotels/{id}', [HotelController::class, 'show']);

// Protected User Routes (Requires JWT Authorization header)
Route::middleware('auth:api')->group(function () {
    Route::get('/me', [AuthController::class, 'me']);
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::post('/refresh', [AuthController::class, 'refresh']);
    Route::get('/bookings', [BookingController::class, 'index']);
    Route::post('/bookings', [BookingController::class, 'store']);
    Route::post('/bookings/{id}/cancel', [BookingController::class, 'cancel']);
});

// Protected Admin Routes (Requires JWT & Admin role)
Route::middleware(['auth:api', 'admin'])->prefix('admin')->group(function () {
    // Stats & Analytics
    Route::get('/stats', [AdminController::class, 'stats']);

    // Hotels CRUD
    Route::get('/hotels', [AdminController::class, 'hotels']);
    Route::post('/hotels', [AdminController::class, 'storeHotel']);
    Route::put('/hotels/{id}', [AdminController::class, 'updateHotel']);
    Route::delete('/hotels/{id}', [AdminController::class, 'deleteHotel']);

    // Bookings Management
    Route::get('/bookings', [AdminController::class, 'bookings']);
    Route::put('/bookings/{id}/status', [AdminController::class, 'updateBookingStatus']);

    // Users Management
    Route::get('/users', [AdminController::class, 'users']);
    Route::put('/users/{id}/role', [AdminController::class, 'updateUserRole']);
});