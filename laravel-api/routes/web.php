<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\LaravelListingController;

Route::get('/', function () {
    return view('welcome');
});

// Laravel mini-task: Simple listings endpoint
Route::get('/laravel/listings', [LaravelListingController::class, 'index']);
