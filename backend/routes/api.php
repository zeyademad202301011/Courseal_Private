<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\V1\AuthController;
use App\Http\Controllers\Api\V1\CourseController;
use App\Http\Controllers\Api\V1\EnrollmentController;
use App\Http\Controllers\Api\V1\FavoriteController;
use App\Http\Controllers\Api\V1\MessageController;
use App\Http\Controllers\Api\V1\FileController;
use App\Http\Controllers\Api\V1\ProfileController;
use App\Http\Controllers\Api\V1\AdminController;
use App\Http\Controllers\Api\V1\JobApplicationController;
use App\Http\Controllers\Api\V1\LiveSessionController;
use App\Http\Controllers\Api\V1\CourseContentController;

    // Test route
    Route::get('/test', function () {
        return response()->json(['message' => 'API is working!']);
    });

    // Simple test route at root level
    Route::get('/debug-test', function () {
        return response()->json(['message' => 'Debug test route working!']);
    });

// V1 API routes
Route::prefix('v1')->group(function () {
    // Test route
    Route::get('/test', function () {
        return response()->json(['message' => 'V1 prefix is working!']);
    });
    
    // Simple test route for properties
    Route::get('/properties-test', function () {
        return response()->json(['message' => 'Properties route is accessible!']);
    });
    
    // Simple static test route
    Route::get('/simple-test', function () {
        return response()->json(['message' => 'Simple test route working!']);
    });
    
    // Public routes
    Route::get('/courses/filter-options', [CourseController::class, 'getFilterOptions']);
    Route::get('/courses', [CourseController::class, 'index']);
    Route::get('/courses/{id}', [CourseController::class, 'show']);
    
    // Auth routes
    Route::post('/auth/register', [AuthController::class, 'register']);
    Route::post('/auth/login', [AuthController::class, 'login']);
    Route::get('/auth/debug-token', [AuthController::class, 'debugToken']);
    
    // Public profile route
    Route::get('/profile/{id}', [ProfileController::class, 'showPublic']);
    
    // Live Sessions routes (public)
    Route::get('/live-sessions', [LiveSessionController::class, 'index']);
    Route::get('/live-sessions/upcoming', [LiveSessionController::class, 'upcoming']);
    Route::get('/live-sessions/past', [LiveSessionController::class, 'past']);
    
    // Course content routes (public access with enrollment checks)
    Route::get('/courses/{courseId}/content', [CourseContentController::class, 'getCourseContent']);
    Route::get('/courses/{courseId}/modules', [CourseContentController::class, 'getModules']);
    Route::get('/courses/{courseId}/modules/{moduleId}/lessons', [CourseContentController::class, 'getModuleLessons']);
    Route::get('/courses/{courseId}/lessons/{lessonId}', [CourseContentController::class, 'getLesson']);
    Route::get('/courses/{courseId}/quizzes/{quizId}', [CourseContentController::class, 'getQuiz']);
    
    // Protected routes
    Route::middleware('auth.mongodb')->group(function () {
        Route::post('/auth/logout', [AuthController::class, 'logout']);
        Route::get('/auth/me', [AuthController::class, 'me']);
        
        // Favorites (All authenticated users)
        Route::get('/favorites', [FavoriteController::class, 'index']);
        Route::post('/favorites', [FavoriteController::class, 'store']);
        Route::delete('/favorites/{id}', [FavoriteController::class, 'destroy']);
        
        // Messages (All authenticated users)
        Route::get('/messages', [MessageController::class, 'index']);
        Route::post('/messages', [MessageController::class, 'store']);
        
        // Profile routes (All authenticated users)
        Route::get('/profile', [ProfileController::class, 'show']);
        Route::put('/profile', [ProfileController::class, 'update']);
        Route::post('/profile/photo', [ProfileController::class, 'uploadPhoto']);
        
        // Course progress routes (authenticated users only)
        Route::post('/courses/{courseId}/lessons/{lessonId}/progress', [CourseContentController::class, 'updateProgress']);
        Route::get('/courses/{courseId}/progress', [CourseContentController::class, 'getUserProgress']);
        
        // Course management (Instructor only)
        Route::middleware('instructor')->group(function () {
            Route::post('/courses', [CourseController::class, 'store']);
            Route::put('/courses/{id}', [CourseController::class, 'update']);
            Route::delete('/courses/{id}', [CourseController::class, 'destroy']);
        });
        
        // Course enrollment (Student only)
        Route::middleware('student')->group(function () {
            Route::post('/courses/{id}/enroll', [CourseController::class, 'enroll']);
            Route::get('/enrollments', [EnrollmentController::class, 'index']);
            Route::get('/enrollments/stats', [EnrollmentController::class, 'stats']);
            Route::get('/enrollments/{id}', [EnrollmentController::class, 'show']);
            Route::put('/enrollments/{id}', [EnrollmentController::class, 'update']);
            Route::delete('/enrollments/{id}', [EnrollmentController::class, 'destroy']);
        });
        
        // Job applications (Employer only)
        Route::middleware('employer')->group(function () {
            Route::put('/applications/{id}/status', [JobApplicationController::class, 'updateStatus']);
            Route::get('/jobs/{jobId}/applications', [JobApplicationController::class, 'getJobApplications']);
        });
        
        // Admin routes (only for admin users)
        Route::middleware('admin')->group(function () {
            Route::get('/admin/test', [AdminController::class, 'test']);
            Route::get('/admin/users', [AdminController::class, 'getUsers']);
            Route::get('/admin/jobs', [AdminController::class, 'getJobs']);
            Route::get('/admin/messages', [AdminController::class, 'getMessages']);
            Route::get('/admin/favorites', [AdminController::class, 'getFavorites']);
            Route::get('/admin/stats', [AdminController::class, 'getStats']);
            Route::delete('/admin/users/{id}', [AdminController::class, 'deleteUser']);
            Route::delete('/admin/jobs/{id}', [AdminController::class, 'deleteJob']);
            Route::delete('/admin/messages/{id}', [AdminController::class, 'deleteMessage']);
            Route::delete('/admin/favorites/{id}', [AdminController::class, 'deleteFavorite']);
            Route::get('/admin/users/{id}', [AdminController::class, 'getUser']);
            Route::put('/admin/users/{id}', [AdminController::class, 'updateUser']);
            Route::get('/admin/jobs/{id}', [AdminController::class, 'getJob']);
            Route::put('/admin/jobs/{id}', [AdminController::class, 'updateJob']);
        });
        
        // File uploads (All authenticated users)
        Route::post('/files/batch', [FileController::class, 'batchUpload']);
        
        // Live Sessions (All authenticated users)
        Route::post('/live-sessions/{id}/register', [LiveSessionController::class, 'register']);
        Route::get('/live-sessions/my-registrations', [LiveSessionController::class, 'myRegistrations']);
        Route::post('/live-sessions/{id}/join', [LiveSessionController::class, 'join']);
    });
});
