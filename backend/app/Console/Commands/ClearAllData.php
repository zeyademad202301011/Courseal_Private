<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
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

class ClearAllData extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'data:clear-all {--force : Force the operation without confirmation}';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Clear all user accounts and related data from the database';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        if (!$this->option('force')) {
            if (!$this->confirm('⚠️  This will delete ALL user accounts and data. Are you sure?')) {
                $this->info('Operation cancelled.');
                return;
            }
            
            if (!$this->confirm('🚨 This action is IRREVERSIBLE. Continue?')) {
                $this->info('Operation cancelled.');
                return;
            }
        }

        $this->info('🗑️  Starting complete database cleanup...');
        $this->newLine();

        try {
            // Clear all collections in order (respecting foreign key constraints)
            $this->info('📚 Clearing course-related data...');
            
            // Clear enrollments first (references courses and users)
            $enrollmentCount = Enrollment::count();
            Enrollment::truncate();
            $this->line("   ✅ Cleared {$enrollmentCount} enrollments");
            
            // Clear progress (references enrollments)
            $progressCount = Progress::count();
            Progress::truncate();
            $this->line("   ✅ Cleared {$progressCount} progress records");
            
            // Clear reviews (references courses and users)
            $reviewCount = Review::count();
            Review::truncate();
            $this->line("   ✅ Cleared {$reviewCount} reviews");
            
            // Clear lessons (references modules)
            $lessonCount = Lesson::count();
            Lesson::truncate();
            $this->line("   ✅ Cleared {$lessonCount} lessons");
            
            // Clear modules (references courses)
            $moduleCount = Module::count();
            Module::truncate();
            $this->line("   ✅ Cleared {$moduleCount} modules");
            
            // Clear courses (references users)
            $courseCount = Course::count();
            Course::truncate();
            $this->line("   ✅ Cleared {$courseCount} courses");
            
            $this->newLine();
            $this->info('💬 Clearing communication data...');
            
            // Clear discussion replies (references discussions)
            $replyCount = DiscussionReply::count();
            DiscussionReply::truncate();
            $this->line("   ✅ Cleared {$replyCount} discussion replies");
            
            // Clear discussions (references courses)
            $discussionCount = Discussion::count();
            Discussion::truncate();
            $this->line("   ✅ Cleared {$discussionCount} discussions");
            
            // Clear messages
            $messageCount = Message::count();
            Message::truncate();
            $this->line("   ✅ Cleared {$messageCount} messages");
            
            $this->newLine();
            $this->info('⭐ Clearing user preferences...');
            
            // Clear favorites (references users and courses)
            $favoriteCount = Favorite::count();
            Favorite::truncate();
            $this->line("   ✅ Cleared {$favoriteCount} favorites");
            
            $this->newLine();
            $this->info('💼 Clearing job-related data...');
            
            // Clear job applications (references users)
            $jobAppCount = JobApplication::count();
            JobApplication::truncate();
            $this->line("   ✅ Cleared {$jobAppCount} job applications");
            
            // Clear properties (references users)
            $propertyCount = Property::count();
            Property::truncate();
            $this->line("   ✅ Cleared {$propertyCount} properties");
            
            // Clear posts (references users)
            $postCount = Post::count();
            Post::truncate();
            $this->line("   ✅ Cleared {$postCount} posts");
            
            $this->newLine();
            $this->info('🔐 Clearing authentication data...');
            
            // Clear personal access tokens (references users)
            $tokenCount = PersonalAccessToken::count();
            PersonalAccessToken::truncate();
            $this->line("   ✅ Cleared {$tokenCount} access tokens");
            
            $this->newLine();
            $this->info('👥 Clearing user accounts...');
            
            // Finally, clear all users
            $userCount = User::count();
            User::truncate();
            $this->line("   ✅ Cleared {$userCount} user accounts");
            
            $this->newLine();
            $this->info('🎉 Database cleanup completed successfully!');
            $this->newLine();
            
            $this->table(
                ['Data Type', 'Count'],
                [
                    ['Users', $userCount],
                    ['Courses', $courseCount],
                    ['Enrollments', $enrollmentCount],
                    ['Messages', $messageCount],
                    ['Favorites', $favoriteCount],
                    ['Reviews', $reviewCount],
                    ['Access Tokens', $tokenCount],
                    ['Progress Records', $progressCount],
                    ['Lessons', $lessonCount],
                    ['Modules', $moduleCount],
                    ['Discussion Replies', $replyCount],
                    ['Discussions', $discussionCount],
                    ['Job Applications', $jobAppCount],
                    ['Properties', $propertyCount],
                    ['Posts', $postCount],
                ]
            );
            
            $totalCleared = $userCount + $courseCount + $enrollmentCount + $messageCount + 
                           $favoriteCount + $reviewCount + $tokenCount + $progressCount + 
                           $lessonCount + $moduleCount + $replyCount + $discussionCount + 
                           $jobAppCount + $propertyCount + $postCount;
            
            $this->info("📊 Total records cleared: {$totalCleared}");
            $this->newLine();
            $this->info('🔧 Disabling database seeders to prevent auto-creation of sample data...');
            
            // Update DatabaseSeeder to not run any seeders
            $seederPath = base_path('database/seeders/DatabaseSeeder.php');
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
            $this->line("   ✅ DatabaseSeeder disabled");
            
            $this->newLine();
            $this->info('✨ All data has been cleared and seeders disabled! You can now start fresh.');
            $this->info('📝 Note: No sample courses or users will be created automatically.');
            
        } catch (\Exception $e) {
            $this->error('❌ Error during cleanup: ' . $e->getMessage());
            $this->error('Stack trace:');
            $this->line($e->getTraceAsString());
            return 1;
        }

        return 0;
    }
}
