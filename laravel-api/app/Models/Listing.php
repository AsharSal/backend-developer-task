<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Listing extends Model
{
    protected $table = 'listings';
    
    protected $fillable = [
        'title',
        'city', 
        'price',
        'bedrooms',
        'agent_id'
    ];
    
    protected $casts = [
        'price' => 'decimal:2',
        'bedrooms' => 'integer',
        'agent_id' => 'integer'
    ];
}
