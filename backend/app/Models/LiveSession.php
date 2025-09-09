<?php

namespace App\Models;

use MongoDB\Laravel\Eloquent\Model;

class LiveSession extends Model
{
    protected $connection = 'mongodb';
    protected $collection = 'live_sessions';

    protected $fillable = [
        'title',
        'description',
        'instructor_id',
        'instructor_name',
        'instructor_avatar',
        'instructor_rating',
        'instructor_students',
        'session_date',
        'session_time',
        'duration_minutes',
        'attendees',
        'max_attendees',
        'price',
        'is_free',
        'tags',
        'thumbnail',
        'is_live',
        'meeting_url',
        'meeting_id',
        'meeting_password',
    ];

    protected $casts = [
        'tags' => 'array',
        'is_free' => 'boolean',
        'is_live' => 'boolean',
        'session_date' => 'date',
        'session_time' => 'datetime:H:i',
        'instructor_rating' => 'decimal:2',
        'price' => 'decimal:2',
    ];

    public function registrations()
    {
        return $this->hasMany(LiveSessionRegistration::class, 'live_session_id');
    }

    public function isFull()
    {
        return $this->attendees >= $this->max_attendees;
    }

    public function isUpcoming()
    {
        $sessionDateTime = \Carbon\Carbon::parse($this->session_date . ' ' . $this->session_time);
        return $sessionDateTime->isFuture();
    }

    public function isPast()
    {
        $sessionDateTime = \Carbon\Carbon::parse($this->session_date . ' ' . $this->session_time);
        return $sessionDateTime->isPast();
    }
}
