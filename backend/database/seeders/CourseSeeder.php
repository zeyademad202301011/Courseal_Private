<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Course;
use App\Models\User;
use App\Models\Module;
use App\Models\Lesson;
use Illuminate\Support\Str;

class CourseSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Create instructor users
        $instructors = [
            [
                'name' => 'Dr. Sarah Johnson',
                'email' => 'sarah.johnson@courseal.com',
                'password' => bcrypt('password'),
                'role' => 'instructor',
                'instructor_bio' => 'Senior Software Engineer with 10+ years of experience in web development and machine learning.',
                'specializations' => ['Web Development', 'Machine Learning', 'Python'],
                'teaching_experience' => ['Senior Software Engineer at Google', 'Lead Developer at Microsoft'],
                'student_count' => 0,
                'course_count' => 0,
                'average_rating' => 4.8,
            ],
            [
                'name' => 'Prof. Michael Chen',
                'email' => 'michael.chen@courseal.com',
                'password' => bcrypt('password'),
                'role' => 'instructor',
                'instructor_bio' => 'UX/UI Design expert with a passion for creating beautiful and functional user interfaces.',
                'specializations' => ['UX Design', 'UI Design', 'Figma', 'Adobe Creative Suite'],
                'teaching_experience' => ['Senior Designer at Apple', 'Design Lead at Airbnb'],
                'student_count' => 0,
                'course_count' => 0,
                'average_rating' => 4.9,
            ],
            [
                'name' => 'Emma Rodriguez',
                'email' => 'emma.rodriguez@courseal.com',
                'password' => bcrypt('password'),
                'role' => 'instructor',
                'instructor_bio' => 'Digital Marketing specialist helping businesses grow their online presence.',
                'specializations' => ['Digital Marketing', 'SEO', 'Social Media Marketing', 'Content Strategy'],
                'teaching_experience' => ['Marketing Director at HubSpot', 'Senior Marketing Manager at Shopify'],
                'student_count' => 0,
                'course_count' => 0,
                'average_rating' => 4.7,
            ],
        ];

        foreach ($instructors as $instructorData) {
            $instructor = User::create($instructorData);
            
            // Create courses for each instructor
            $this->createCoursesForInstructor($instructor);
        }
    }

    private function createCoursesForInstructor(User $instructor): void
    {
        if ($instructor->email === 'sarah.johnson@courseal.com') {
            // Create Web Development Course
            $course = Course::create([
                'title' => 'Complete Web Development Bootcamp',
                'description' => 'Learn web development from scratch with HTML, CSS, JavaScript, and modern frameworks.',
                'long_description' => 'This comprehensive course covers everything you need to know to become a full-stack web developer.',
                'slug' => 'complete-web-development-bootcamp',
                'category' => 'Programming',
                'difficulty' => 'beginner',
                'price' => 89.99,
                'language' => 'English',
                'thumbnail' => 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800',
                'requirements' => ['Basic computer skills', 'No programming experience required'],
                'learning_outcomes' => [
                    'Build responsive websites with HTML, CSS, and JavaScript',
                    'Create dynamic web applications with React',
                    'Develop backend APIs with Node.js and Express',
                    'Deploy applications to the cloud'
                ],
                'duration_hours' => 40,
                'student_count' => 0,
                'rating' => 4.8,
                'review_count' => 0,
                'status' => 'published',
                'is_published' => true,
                'instructor_id' => $instructor->_id,
            ]);

            // Create modules for the course
            $this->createModulesForCourse($course);
        }

        if ($instructor->email === 'michael.chen@courseal.com') {
            // Create UX/UI Design Course
            $course = Course::create([
                'title' => 'UX/UI Design Masterclass',
                'description' => 'Learn to create beautiful and functional user interfaces with modern design tools.',
                'long_description' => 'Master the art of user experience and user interface design.',
                'slug' => 'ux-ui-design-masterclass',
                'category' => 'Design',
                'difficulty' => 'beginner',
                'price' => 99.99,
                'language' => 'English',
                'thumbnail' => 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800',
                'requirements' => ['Basic computer skills', 'No design experience required'],
                'learning_outcomes' => [
                    'Understand UX/UI design principles and best practices',
                    'Conduct user research and create user personas',
                    'Design wireframes and prototypes',
                    'Master modern design tools like Figma'
                ],
                'duration_hours' => 35,
                'student_count' => 0,
                'rating' => 4.9,
                'review_count' => 0,
                'status' => 'published',
                'is_published' => true,
                'instructor_id' => $instructor->_id,
            ]);

            // Create modules for the course
            $this->createModulesForCourse($course);
        }

        if ($instructor->email === 'emma.rodriguez@courseal.com') {
            // Create Digital Marketing Course
            $course = Course::create([
                'title' => 'Digital Marketing Strategy',
                'description' => 'Learn comprehensive digital marketing strategies to grow your business online.',
                'long_description' => 'Master digital marketing from strategy to execution.',
                'slug' => 'digital-marketing-strategy',
                'category' => 'Marketing',
                'difficulty' => 'beginner',
                'price' => 79.99,
                'language' => 'English',
                'thumbnail' => 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800',
                'requirements' => ['Basic computer skills', 'Interest in marketing'],
                'learning_outcomes' => [
                    'Develop comprehensive digital marketing strategies',
                    'Master SEO and content marketing',
                    'Create effective social media campaigns',
                    'Analyze marketing performance with analytics'
                ],
                'duration_hours' => 30,
                'student_count' => 0,
                'rating' => 4.7,
                'review_count' => 0,
                'status' => 'published',
                'is_published' => true,
                'instructor_id' => $instructor->_id,
            ]);

            // Create modules for the course
            $this->createModulesForCourse($course);
        }
    }

    private function createModulesForCourse(Course $course): void
    {
        // Create sample modules
        $modules = [
            [
                'title' => 'Introduction to the Course',
                'description' => 'Get started with the fundamentals',
                'order' => 1,
                'duration_hours' => 2,
                'course_id' => $course->_id,
            ],
            [
                'title' => 'Core Concepts',
                'description' => 'Learn the essential concepts and principles',
                'order' => 2,
                'duration_hours' => 4,
                'course_id' => $course->_id,
            ],
            [
                'title' => 'Practical Applications',
                'description' => 'Apply what you learned in real-world scenarios',
                'order' => 3,
                'duration_hours' => 6,
                'course_id' => $course->_id,
            ],
        ];

        foreach ($modules as $moduleData) {
            $module = Module::create($moduleData);
            
            // Create sample lessons for each module
            $this->createLessonsForModule($module);
        }
    }

    private function createLessonsForModule(Module $module): void
    {
        $lessons = [
            [
                'title' => 'Welcome to the Module',
                'content' => 'This is an introduction to the module content.',
                'order' => 1,
                'duration_minutes' => 15,
                'type' => 'video',
                'video_url' => 'https://example.com/video1.mp4',
                'module_id' => $module->_id,
            ],
            [
                'title' => 'Key Concepts',
                'content' => 'Learn the key concepts and principles.',
                'order' => 2,
                'duration_minutes' => 25,
                'type' => 'video',
                'video_url' => 'https://example.com/video2.mp4',
                'module_id' => $module->_id,
            ],
            [
                'title' => 'Practice Exercise',
                'content' => 'Complete this practice exercise to reinforce your learning.',
                'order' => 3,
                'duration_minutes' => 30,
                'type' => 'text',
                'module_id' => $module->_id,
            ],
        ];

        foreach ($lessons as $lessonData) {
            Lesson::create($lessonData);
        }
    }
}
