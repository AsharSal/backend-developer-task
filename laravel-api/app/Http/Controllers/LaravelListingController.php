<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Listing;

class LaravelListingController extends Controller
{
    /**
     * Display a list of real estate listings.
     * Laravel mini-task: Fetch all listings from MySQL and return as JSON with source field.
     *
     * @return \Illuminate\Http\JsonResponse
     */
    public function index()
    {
        // Fetch all listings from the MySQL database
        $listings = Listing::all();
        
        // Add the required "source" field to each listing
        $listingsWithSource = $listings->map(function ($listing) {
            $listingArray = $listing->toArray();
            $listingArray['source'] = 'laravel';
            return $listingArray;
        });

        return response()->json($listingsWithSource);
    }
}
