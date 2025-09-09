<?php

require_once __DIR__ . '/../../vendor/autoload.php';

use App\Models\User;
use App\Models\Course;
use App\Models\Enrollment;
use App\Models\PersonalAccessToken;
use App\Models\Message;
use App\Models\Favorite;
use App\Models\Review;
use App\Models\Progress;
use App\Models\Module;
use App\Models\Lesson;
use App\Models\Discussion;
use App\Models\DiscussionReply;
use App\Models\JobApplication;
use App\Models\Property;
use App\Models\Post;

echo "🗑️  Starting complete database cleanup...\n\n";

try {
    // Clear all collections in order (respecting foreign key constraints)
    echo "📚 Clearing course-related data...\n";
    
    // Clear enrollments first (references courses and users)
    $enrollmentCount = Enrollment::count();
    Enrollment::truncate();
    echo "   ✅ Cleared {$enrollmentCount} enrollments\n";
    
    // Clear progress (references enrollments)
    $progressCount = Progress::count();
    Progress::truncate();
    echo "   ✅ Cleared {$progressCount} progress records\n";
    
    // Clear reviews (references courses and users)
    $reviewCount = Review::count();
    Review::truncate();
    echo "   ✅ Cleared {$reviewCount} reviews\n";
    
    // Clear lessons (references modules)
    $lessonCount = Lesson::count();
    Lesson::truncate();
    echo "   ✅ Cleared {$lessonCount} lessons\n";
    
    // Clear modules (references courses)
    $moduleCount = Module::count();
    Module::truncate();
    echo "   ✅ Cleared {$moduleCount} modules\n";
    
    // Clear courses (references users)
    $courseCount = Course::count();
    Course::truncate();
    echo "   ✅ Cleared {$courseCount} courses\n";
    
    echo "\n💬 Clearing communication data...\n";
    
    // Clear discussion replies (references discussions)
    $replyCount = DiscussionReply::count();
    DiscussionReply::truncate();
    echo "   ✅ Cleared {$replyCount} discussion replies\n";
    
    // Clear discussions (references courses)
    $discussionCount = Discussion::count();
    Discussion::truncate();
    echo "   ✅ Cleared {$discussionCount} discussions\n";
    
    // Clear messages
    $messageCount = Message::count();
    Message::truncate();
    echo "   ✅ Cleared {$messageCount} messages\n";
    
    echo "\n⭐ Clearing user preferences...\n";
    
    // Clear favorites (references users and courses)
    $favoriteCount = Favorite::count();
    Favorite::truncate();
    echo "   ✅ Cleared {$favoriteCount} favorites\n";
    
    echo "\n💼 Clearing job-related data...\n";
    
    // Clear job applications (references users)
    $jobAppCount = JobApplication::count();
    JobApplication::truncate();
    echo "   ✅ Cleared {$jobAppCount} job applications\n";
    
    // Clear properties (references users)
    $propertyCount = Property::count();
    Property::truncate();
    echo "   ✅ Cleared {$propertyCount} properties\n";
    
    // Clear posts (references users)
    $postCount = Post::count();
    Post::truncate();
    echo "   ✅ Cleared {$postCount} posts\n";
    
    echo "\n🔐 Clearing authentication data...\n";
    
    // Clear personal access tokens (references users)
    $tokenCount = PersonalAccessToken::count();
    PersonalAccessToken::truncate();
    echo "   ✅ Cleared {$tokenCount} access tokens\n";
    
    echo "\n👥 Clearing user accounts...\n";
    
    // Finally, clear all users
    $userCount = User::count();
    User::truncate();
    echo "   ✅ Cleared {$userCount} user accounts\n";
    
    echo "\n🎉 Database cleanup completed successfully!\n";
    echo "📊 Summary:\n";
    echo "   - Users: {$userCount}\n";
    echo "   - Courses: {$courseCount}\n";
    echo "   - Enrollments: {$enrollmentCount}\n";
    echo "   - Messages: {$messageCount}\n";
    echo "   - Favorites: {$favoriteCount}\n";
    echo "   - Reviews: {$reviewCount}\n";
    echo "   - Access Tokens: {$tokenCount}\n";
    echo "   - Total records cleared: " . ($userCount + $courseCount + $enrollmentCount + $messageCount + $favoriteCount + $reviewCount + $tokenCount + $progressCount + $lessonCount + $moduleCount + $replyCount + $discussionCount + $jobAppCount + $propertyCount + $postCount) . "\n";
    
} catch (Exception $e) {
    echo "❌ Error during cleanup: " . $e->getMessage() . "\n";
    echo "Stack trace:\n" . $e->getTraceAsString() . "\n";
    exit(1);
}

    echo "\n🔧 Disabling database seeders to prevent auto-creation of sample data...\n";
    
    // Update DatabaseSeeder to not run any seeders
    $seederPath = __DIR__ . '/seeders/DatabaseSeeder.php';
    $seederContent = file_get_contents($seederPath);
    
    // Comment out the seeder calls
    $seederContent = str_replace(
        '$this->call([',
        '// $this->call([',
        $seederContent
    );
    $seederContent = str_replace(
        'CourseSeeder::class,',
        '// CourseSeeder::class,',
        $seederContent
    );
    $seederContent = str_replace(
        ']);',
        '// ]);',
        $seederContent
    );
    
    file_put_contents($seederPath, $seederContent);
    echo "   ✅ DatabaseSeeder disabled\n";
    
    echo "\n✨ All data has been cleared and seeders disabled! You can now start fresh.\n";
    echo "📝 Note: No sample courses or users will be created automatically.\n";
