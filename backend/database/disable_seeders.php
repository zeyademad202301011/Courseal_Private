<?php

echo "🔧 Disabling database seeders to prevent auto-creation of sample data...\n\n";

try {
    // Update DatabaseSeeder to not run any seeders
    $seederPath = __DIR__ . '/seeders/DatabaseSeeder.php';
    
    if (!file_exists($seederPath)) {
        echo "❌ DatabaseSeeder.php not found at: {$seederPath}\n";
        exit(1);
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
        echo "✅ DatabaseSeeder disabled successfully!\n";
        echo "📝 Sample courses and users will no longer be created automatically.\n";
    } else {
        echo "ℹ️  DatabaseSeeder was already disabled.\n";
    }
    
    echo "\n🎉 Done! You can now create accounts without default courses appearing.\n";
    
} catch (Exception $e) {
    echo "❌ Error disabling seeders: " . $e->getMessage() . "\n";
    exit(1);
}



