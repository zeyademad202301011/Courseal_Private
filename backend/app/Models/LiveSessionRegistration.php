<?php

namespace App\Models;

use MongoDB\Laravel\Eloquent\Model;

class LiveSessionRegistration extends Model
{
    protected $connection = 'mongodb';
    protected $collection = 'live_session_registrations';

    protected $fillable = [
        'live_session_id',
        'user_id',
        'user_name',
        'user_email',
        'attended',
        'registered_at',
    ];

    protected $casts = [
        'attended' => 'boolean',
        'registered_at' => 'datetime',
    ];

    public function liveSession()
    {
        return $this->belongsTo(LiveSession::class, 'live_session_id');
    }
}
