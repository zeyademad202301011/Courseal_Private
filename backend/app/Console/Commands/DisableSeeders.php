<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;

class DisableSeeders extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'seeders:disable';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Disable database seeders to prevent auto-creation of sample data';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $this->info('🔧 Disabling database seeders to prevent auto-creation of sample data...');
        $this->newLine();

        try {
            // Update DatabaseSeeder to not run any seeders
            $seederPath = base_path('database/seeders/DatabaseSeeder.php');
            
            if (!file_exists($seederPath)) {
                $this->error('❌ DatabaseSeeder.php not found at: ' . $seederPath);
                return 1;
            }
            
            $seederContent = file_get_contents($seederPath);
            $originalContent = $seederContent;
            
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
            
            if ($seederContent !== $originalContent) {
                file_put_contents($seederPath, $seederContent);
                $this->info('✅ DatabaseSeeder disabled successfully!');
                $this->info('📝 Sample courses and users will no longer be created automatically.');
            } else {
                $this->info('ℹ️  DatabaseSeeder was already disabled.');
            }
            
            $this->newLine();
            $this->info('🎉 Done! You can now create accounts without default courses appearing.');
            
        } catch (\Exception $e) {
            $this->error('❌ Error disabling seeders: ' . $e->getMessage());
            return 1;
        }

        return 0;
    }
}



