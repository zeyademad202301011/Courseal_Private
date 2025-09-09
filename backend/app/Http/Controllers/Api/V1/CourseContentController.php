<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\Course;
use App\Models\CourseModule;
use App\Models\CourseLesson;
use App\Models\CourseQuiz;
use App\Models\QuizQuestion;
use App\Models\LessonProgress;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class CourseContentController extends Controller
{
    /**
     * Get course content structure
     */
    public function getCourseContent(Request $request, $courseId): JsonResponse
    {
        try {
            $course = Course::with(['modules.lessons', 'modules.quizzes.questions'])->find($courseId);
            
            if (!$course) {
                return response()->json([
                    'success' => false,
                    'message' => 'Course not found'
                ], 404);
            }

            $user = $request->user();
            $isEnrolled = false;
            
            if ($user) {
                // Check if user is enrolled
                $isEnrolled = $course->isEnrolled($user->_id);
            }

            // If user is not enrolled, only show preview lessons
            if (!$isEnrolled) {
                $course->modules->each(function ($module) {
                    $module->lessons = $module->lessons->filter(function ($lesson) {
                        return $lesson->is_preview;
                    });
                    $module->quizzes = collect(); // Hide quizzes for non-enrolled users
                });
            }

            return response()->json([
                'success' => true,
                'data' => $course,
                'is_enrolled' => $isEnrolled,
                'message' => 'Course content retrieved successfully'
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to retrieve course content',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Get course modules
     */
    public function getModules(Request $request, $courseId): JsonResponse
    {
        try {
            $modules = CourseModule::where('course_id', $courseId)
                ->where('is_published', true)
                ->orderBy('order_index')
                ->get();

            return response()->json([
                'success' => true,
                'data' => $modules,
                'message' => 'Course modules retrieved successfully'
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to retrieve modules',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Get module lessons
     */
    public function getModuleLessons(Request $request, $courseId, $moduleId): JsonResponse
    {
        try {
            $lessons = CourseLesson::where('course_id', $courseId)
                ->where('module_id', $moduleId)
                ->where('is_published', true)
                ->orderBy('order_index')
                ->get();

            return response()->json([
                'success' => true,
                'data' => $lessons,
                'message' => 'Module lessons retrieved successfully'
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to retrieve lessons',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Get lesson details
     */
    public function getLesson(Request $request, $courseId, $lessonId): JsonResponse
    {
        try {
            $lesson = CourseLesson::where('course_id', $courseId)
                ->where('_id', $lessonId)
                ->where('is_published', true)
                ->first();

            if (!$lesson) {
                return response()->json([
                    'success' => false,
                    'message' => 'Lesson not found'
                ], 404);
            }

            $user = $request->user();
            $isEnrolled = false;
            
            if ($user) {
                $course = Course::find($courseId);
                $isEnrolled = $course ? $course->isEnrolled($user->_id) : false;
            }

            // If user is not enrolled and lesson is not a preview, deny access
            if (!$isEnrolled && !$lesson->is_preview) {
                return response()->json([
                    'success' => false,
                    'message' => 'You need to enroll in this course to access this lesson'
                ], 403);
            }

            // If it's a quiz lesson, load the quiz with questions
            if ($lesson->lesson_type === 'quiz' && $lesson->quiz_id) {
                $lesson->load('quiz.questions');
            }

            return response()->json([
                'success' => true,
                'data' => $lesson,
                'is_enrolled' => $isEnrolled,
                'message' => 'Lesson retrieved successfully'
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to retrieve lesson',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Get quiz details
     */
    public function getQuiz(Request $request, $courseId, $quizId): JsonResponse
    {
        try {
            $quiz = CourseQuiz::where('course_id', $courseId)
                ->where('_id', $quizId)
                ->where('is_published', true)
                ->with('questions')
                ->first();

            if (!$quiz) {
                return response()->json([
                    'success' => false,
                    'message' => 'Quiz not found'
                ], 404);
            }

            return response()->json([
                'success' => true,
                'data' => $quiz,
                'message' => 'Quiz retrieved successfully'
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to retrieve quiz',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Update lesson progress
     */
    public function updateProgress(Request $request, $courseId, $lessonId): JsonResponse
    {
        try {
            $user = $request->user();
            
            if (!$user) {
                return response()->json([
                    'success' => false,
                    'message' => 'User not authenticated'
                ], 401);
            }

            $lesson = CourseLesson::where('course_id', $courseId)
                ->where('_id', $lessonId)
                ->first();

            if (!$lesson) {
                return response()->json([
                    'success' => false,
                    'message' => 'Lesson not found'
                ], 404);
            }

            $progress = LessonProgress::updateOrCreate(
                [
                    'user_id' => $user->_id,
                    'lesson_id' => $lessonId,
                ],
                [
                    'course_id' => $courseId,
                    'is_completed' => $request->input('is_completed', false),
                    'progress_percentage' => $request->input('progress_percentage', 0),
                    'completed_at' => $request->input('is_completed') ? now() : null,
                ]
            );

            return response()->json([
                'success' => true,
                'data' => $progress,
                'message' => 'Progress updated successfully'
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to update progress',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Get user's course progress
     */
    public function getUserProgress(Request $request, $courseId): JsonResponse
    {
        try {
            $user = $request->user();
            
            if (!$user) {
                return response()->json([
                    'success' => false,
                    'message' => 'User not authenticated'
                ], 401);
            }

            $progress = LessonProgress::where('user_id', $user->_id)
                ->where('course_id', $courseId)
                ->get();

            return response()->json([
                'success' => true,
                'data' => $progress,
                'message' => 'User progress retrieved successfully'
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to retrieve progress',
                'error' => $e->getMessage()
            ], 500);
        }
    }
}
