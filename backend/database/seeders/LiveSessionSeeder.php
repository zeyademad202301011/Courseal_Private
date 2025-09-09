<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\LiveSession;

class LiveSessionSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $sessions = [
            [
                'title' => 'Advanced React Patterns',
                'description' => 'Join us for an interactive session where we\'ll explore advanced React patterns including render props, higher-order components, and custom hooks.',
                'instructor_id' => 'instructor_1',
                'instructor_name' => 'Dr. Sarah Chen',
                'instructor_avatar' => 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face',
                'instructor_rating' => 4.9,
                'instructor_students' => 1247,
                'session_date' => now()->addDays(1)->toDateString(),
                'session_time' => '14:00:00',
                'duration_minutes' => 90,
                'attendees' => 156,
                'max_attendees' => 200,
                'price' => 29.99,
                'is_free' => false,
                'tags' => ['React', 'Advanced', 'Live Coding'],
                'thumbnail' => 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=250&fit=crop',
                'is_live' => false,
                'meeting_url' => 'https://zoom.us/j/123456789',
                'meeting_id' => '123456789',
                'meeting_password' => 'react2024',
            ],
            [
                'title' => 'Machine Learning Fundamentals',
                'description' => 'A comprehensive introduction to machine learning concepts, algorithms, and practical applications using Python.',
                'instructor_id' => 'instructor_2',
                'instructor_name' => 'Prof. Michael Rodriguez',
                'instructor_avatar' => 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
                'instructor_rating' => 4.8,
                'instructor_students' => 892,
                'session_date' => now()->addDays(2)->toDateString(),
                'session_time' => '16:00:00',
                'duration_minutes' => 120,
                'attendees' => 89,
                'max_attendees' => 150,
                'price' => 0,
                'is_free' => true,
                'tags' => ['Machine Learning', 'Python', 'Beginner'],
                'thumbnail' => 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop',
                'is_live' => false,
                'meeting_url' => 'https://zoom.us/j/987654321',
                'meeting_id' => '987654321',
                'meeting_password' => 'ml2024',
            ],
            [
                'title' => 'UI/UX Design Workshop',
                'description' => 'Learn the fundamentals of user interface and user experience design through hands-on exercises and real-world examples.',
                'instructor_id' => 'instructor_3',
                'instructor_name' => 'Alex Thompson',
                'instructor_avatar' => 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
                'instructor_rating' => 4.7,
                'instructor_students' => 567,
                'session_date' => now()->toDateString(),
                'session_time' => '10:00:00',
                'duration_minutes' => 60,
                'attendees' => 234,
                'max_attendees' => 300,
                'price' => 19.99,
                'is_free' => false,
                'tags' => ['Design', 'UX', 'Workshop'],
                'thumbnail' => 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop',
                'is_live' => true,
                'meeting_url' => 'https://zoom.us/j/456789123',
                'meeting_id' => '456789123',
                'meeting_password' => 'design2024',
            ],
            [
                'title' => 'JavaScript ES6+ Features',
                'description' => 'Deep dive into modern JavaScript features including arrow functions, destructuring, async/await, and modules.',
                'instructor_id' => 'instructor_4',
                'instructor_name' => 'David Wilson',
                'instructor_avatar' => 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
                'instructor_rating' => 4.9,
                'instructor_students' => 1890,
                'session_date' => now()->subDays(2)->toDateString(),
                'session_time' => '15:00:00',
                'duration_minutes' => 75,
                'attendees' => 189,
                'max_attendees' => 250,
                'price' => 24.99,
                'is_free' => false,
                'tags' => ['JavaScript', 'ES6', 'Modern JS'],
                'thumbnail' => 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=250&fit=crop',
                'is_live' => false,
                'meeting_url' => 'https://zoom.us/j/789123456',
                'meeting_id' => '789123456',
                'meeting_password' => 'js2024',
            ],
            [
                'title' => 'Database Design Principles',
                'description' => 'Learn essential database design concepts, normalization, indexing, and performance optimization.',
                'instructor_id' => 'instructor_5',
                'instructor_name' => 'Lisa Park',
                'instructor_avatar' => 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face',
                'instructor_rating' => 4.8,
                'instructor_students' => 1456,
                'session_date' => now()->subDays(5)->toDateString(),
                'session_time' => '11:00:00',
                'duration_minutes' => 90,
                'attendees' => 145,
                'max_attendees' => 200,
                'price' => 34.99,
                'is_free' => false,
                'tags' => ['Database', 'SQL', 'Design'],
                'thumbnail' => 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=400&h=250&fit=crop',
                'is_live' => false,
                'meeting_url' => 'https://zoom.us/j/321654987',
                'meeting_id' => '321654987',
                'meeting_password' => 'db2024',
            ],
        ];

        foreach ($sessions as $sessionData) {
            LiveSession::create($sessionData);
        }
    }
}
