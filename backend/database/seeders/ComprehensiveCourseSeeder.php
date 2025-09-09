<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Course;
use App\Models\CourseModule;
use App\Models\CourseLesson;
use App\Models\CourseQuiz;
use App\Models\QuizQuestion;

class ComprehensiveCourseSeeder extends Seeder
{
    public function run(): void
    {
        $this->createReactCourse();
        $this->createPythonCourse();
        $this->createJavaScriptCourse();
        $this->createMLCourse();
        $this->createDesignCourse();
        
        echo "Comprehensive courses created successfully!\n";
    }

    private function createReactCourse()
    {
        $reactCourse = Course::create([
            'title' => 'Complete React Development Bootcamp',
            'description' => 'Master React from fundamentals to advanced concepts. Build real-world applications with hooks, context, routing, and state management.',
            'slug' => 'complete-react-development-bootcamp',
            'category' => 'Web Development',
            'difficulty_level' => 'intermediate',
            'duration' => 40,
            'price' => 89.99,
            'instructor_id' => 'instructor_1',
            'thumbnail' => 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=250&fit=crop',
            'banner_image' => 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=1200&h=400&fit=crop',
            'status' => 'published',
            'is_featured' => true,
            'is_published' => true,
            'prerequisites' => ['Basic JavaScript knowledge', 'HTML/CSS fundamentals'],
            'learning_objectives' => [
                'Build modern React applications',
                'Master React Hooks and Context',
                'Implement routing and state management',
                'Deploy React applications'
            ],
            'target_audience' => ['Web developers', 'Frontend developers', 'JavaScript developers'],
            'language' => 'English',
            'certificate_available' => true,
            'max_students' => 1000,
            'enrollment_count' => 0,
            'rating' => 0,
            'review_count' => 0,
        ]);

        // Module 1: React Fundamentals
        $module1 = CourseModule::create([
            'course_id' => $reactCourse->_id,
            'title' => 'React Fundamentals',
            'description' => 'Learn the core concepts of React including components, JSX, and props.',
            'order_index' => 1,
            'is_published' => true,
        ]);

        // Module 1 Lessons
        CourseLesson::create([
            'course_id' => $reactCourse->_id,
            'module_id' => $module1->_id,
            'title' => 'Introduction to React',
            'description' => 'Understanding what React is and why it\'s popular',
            'lesson_type' => 'video',
            'video_url' => 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
            'video_duration' => 900, // 15 minutes
            'order_index' => 1,
            'is_published' => true,
            'is_preview' => true,
        ]);

        CourseLesson::create([
            'course_id' => $reactCourse->_id,
            'module_id' => $module1->_id,
            'title' => 'Setting Up Your Development Environment',
            'description' => 'Install Node.js, create-react-app, and set up your first React project',
            'lesson_type' => 'reading',
            'content' => '# Setting Up Your Development Environment

## Prerequisites
Before we start building React applications, you need to have the following installed on your computer:

### 1. Node.js and npm
Node.js is a JavaScript runtime that allows you to run JavaScript on your computer. npm (Node Package Manager) comes bundled with Node.js.

**Download and install Node.js from:** https://nodejs.org/

**Verify installation:**
```bash
node --version
npm --version
```

### 2. Code Editor
We recommend using Visual Studio Code with the following extensions:
- ES7+ React/Redux/React-Native snippets
- Prettier - Code formatter
- Auto Rename Tag
- Bracket Pair Colorizer

### 3. Browser Developer Tools
Make sure you have Chrome or Firefox with developer tools enabled.

## Creating Your First React App

### Using Create React App
Create React App is the official way to create single-page React applications.

```bash
npx create-react-app my-first-react-app
cd my-first-react-app
npm start
```

This will:
- Create a new React application
- Install all necessary dependencies
- Start the development server
- Open your app in the browser at http://localhost:3000

## Next Steps
Now that you have your development environment set up, you\'re ready to start learning React fundamentals!',
            'order_index' => 2,
            'is_published' => true,
            'is_preview' => false,
        ]);

        CourseLesson::create([
            'course_id' => $reactCourse->_id,
            'module_id' => $module1->_id,
            'title' => 'Understanding JSX',
            'description' => 'Learn JSX syntax and how it differs from HTML',
            'lesson_type' => 'video',
            'video_url' => 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
            'video_duration' => 1200, // 20 minutes
            'order_index' => 3,
            'is_published' => true,
            'is_preview' => false,
        ]);

        // Module 1 Quiz
        $quiz1 = CourseQuiz::create([
            'course_id' => $reactCourse->_id,
            'module_id' => $module1->_id,
            'title' => 'React Fundamentals Quiz',
            'description' => 'Test your understanding of React basics',
            'time_limit' => 15, // 15 minutes
            'passing_score' => 70,
            'max_attempts' => 3,
            'is_published' => true,
        ]);

        // Quiz Questions
        QuizQuestion::create([
            'quiz_id' => $quiz1->_id,
            'question' => 'What is React?',
            'question_type' => 'multiple_choice',
            'options' => [
                'A JavaScript library for building user interfaces',
                'A CSS framework',
                'A database management system',
                'A server-side framework'
            ],
            'correct_answer' => ['A JavaScript library for building user interfaces'],
            'explanation' => 'React is a JavaScript library developed by Facebook for building user interfaces, particularly web applications.',
            'points' => 1,
            'order_index' => 1,
        ]);

        QuizQuestion::create([
            'quiz_id' => $quiz1->_id,
            'question' => 'JSX is a syntax extension for JavaScript.',
            'question_type' => 'true_false',
            'correct_answer' => ['true'],
            'explanation' => 'JSX is indeed a syntax extension for JavaScript that allows you to write HTML-like code in your JavaScript files.',
            'points' => 1,
            'order_index' => 2,
        ]);

        QuizQuestion::create([
            'quiz_id' => $quiz1->_id,
            'question' => 'What command is used to create a new React app?',
            'question_type' => 'fill_blank',
            'correct_answer' => ['npx create-react-app'],
            'explanation' => 'npx create-react-app is the official command to create a new React application.',
            'points' => 1,
            'order_index' => 3,
        ]);

        // Module 2: Components and Props
        $module2 = CourseModule::create([
            'course_id' => $reactCourse->_id,
            'title' => 'Components and Props',
            'description' => 'Learn how to create and use React components with props.',
            'order_index' => 2,
            'is_published' => true,
        ]);

        CourseLesson::create([
            'course_id' => $reactCourse->_id,
            'module_id' => $module2->_id,
            'title' => 'Creating Your First Component',
            'description' => 'Learn how to create functional and class components',
            'lesson_type' => 'video',
            'video_url' => 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
            'video_duration' => 1800, // 30 minutes
            'order_index' => 1,
            'is_published' => true,
            'is_preview' => false,
        ]);

        CourseLesson::create([
            'course_id' => $reactCourse->_id,
            'module_id' => $module2->_id,
            'title' => 'Understanding Props',
            'description' => 'Learn how to pass data between components using props',
            'lesson_type' => 'reading',
            'content' => '# Understanding Props in React

## What are Props?
Props (short for properties) are a way of passing data from parent components to child components in React. They are read-only and help make components reusable.

## Basic Props Usage

### Parent Component
```javascript
import React from \'react\';
import ChildComponent from \'./ChildComponent\';

function ParentComponent() {
  return (
    <div>
      <ChildComponent name="John" age={25} />
      <ChildComponent name="Jane" age={30} />
    </div>
  );
}

export default ParentComponent;
```

### Child Component
```javascript
import React from \'react\';

function ChildComponent(props) {
  return (
    <div>
      <h2>Hello, {props.name}!</h2>
      <p>You are {props.age} years old.</p>
    </div>
  );
}

export default ChildComponent;
```

## Destructuring Props
You can destructure props for cleaner code:

```javascript
function ChildComponent({ name, age }) {
  return (
    <div>
      <h2>Hello, {name}!</h2>
      <p>You are {age} years old.</p>
    </div>
  );
}
```

## Key Points to Remember
- Props are read-only
- Props are passed down from parent to child
- Props can be strings, numbers, objects, arrays, or functions
- Use destructuring for cleaner code
- Set default values when appropriate',
            'order_index' => 2,
            'is_published' => true,
            'is_preview' => false,
        ]);
    }

    private function createPythonCourse()
    {
        $pythonCourse = Course::create([
            'title' => 'Python Programming Masterclass',
            'description' => 'Complete Python programming course from beginner to advanced. Learn data structures, algorithms, web development, and more.',
            'slug' => 'python-programming-masterclass',
            'category' => 'Programming',
            'difficulty_level' => 'beginner',
            'duration' => 60,
            'price' => 79.99,
            'instructor_id' => 'instructor_2',
            'thumbnail' => 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=400&h=250&fit=crop',
            'banner_image' => 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=1200&h=400&fit=crop',
            'status' => 'published',
            'is_featured' => true,
            'is_published' => true,
            'prerequisites' => ['No programming experience required'],
            'learning_objectives' => [
                'Master Python syntax and fundamentals',
                'Build real-world applications',
                'Learn data structures and algorithms',
                'Create web applications with Flask/Django'
            ],
            'target_audience' => ['Beginners', 'Career changers', 'Students'],
            'language' => 'English',
            'certificate_available' => true,
            'max_students' => 2000,
            'enrollment_count' => 0,
            'rating' => 0,
            'review_count' => 0,
        ]);

        // Python Module 1: Python Basics
        $pythonModule1 = CourseModule::create([
            'course_id' => $pythonCourse->_id,
            'title' => 'Python Basics',
            'description' => 'Learn Python syntax, variables, data types, and basic operations.',
            'order_index' => 1,
            'is_published' => true,
        ]);

        CourseLesson::create([
            'course_id' => $pythonCourse->_id,
            'module_id' => $pythonModule1->_id,
            'title' => 'Introduction to Python',
            'description' => 'What is Python and why is it popular?',
            'lesson_type' => 'video',
            'video_url' => 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
            'video_duration' => 600, // 10 minutes
            'order_index' => 1,
            'is_published' => true,
            'is_preview' => true,
        ]);

        CourseLesson::create([
            'course_id' => $pythonCourse->_id,
            'module_id' => $pythonModule1->_id,
            'title' => 'Variables and Data Types',
            'description' => 'Learn about Python variables and different data types',
            'lesson_type' => 'reading',
            'content' => '# Variables and Data Types in Python

## Variables
In Python, variables are created when you assign a value to them. You don\'t need to declare variables with a specific type.

```python
# Creating variables
name = "John"
age = 25
height = 5.9
is_student = True

print(name)    # Output: John
print(age)     # Output: 25
print(height)  # Output: 5.9
print(is_student)  # Output: True
```

## Data Types
Python has several built-in data types:

### 1. Numbers
```python
# Integers
x = 10
y = -5

# Floats
a = 3.14
b = -2.5

# Complex numbers
c = 3 + 4j
```

### 2. Strings
```python
# Single quotes
name = \'John\'

# Double quotes
message = "Hello, World!"

# Triple quotes for multi-line strings
poem = """Roses are red,
Violets are blue,
Python is awesome,
And so are you!"""
```

### 3. Lists
```python
# Creating lists
fruits = ["apple", "banana", "orange"]
numbers = [1, 2, 3, 4, 5]
mixed = [1, "hello", 3.14, True]

# Accessing elements
print(fruits[0])  # Output: apple
print(fruits[-1]) # Output: orange
```

## Practice Exercises
1. Create variables for your name, age, and favorite color
2. Create a list of your favorite foods
3. Create a dictionary with information about yourself
4. Try converting between different data types',
            'order_index' => 2,
            'is_published' => true,
            'is_preview' => false,
        ]);
    }

    private function createJavaScriptCourse()
    {
        Course::create([
            'title' => 'JavaScript Complete Guide',
            'description' => 'Master JavaScript from ES6+ to advanced concepts. Learn async programming, DOM manipulation, and modern frameworks.',
            'slug' => 'javascript-complete-guide',
            'category' => 'Web Development',
            'difficulty_level' => 'intermediate',
            'duration' => 50,
            'price' => 99.99,
            'instructor_id' => 'instructor_3',
            'thumbnail' => 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=250&fit=crop',
            'banner_image' => 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=1200&h=400&fit=crop',
            'status' => 'published',
            'is_featured' => true,
            'is_published' => true,
            'prerequisites' => ['Basic HTML/CSS knowledge'],
            'learning_objectives' => [
                'Master modern JavaScript (ES6+)',
                'Learn async programming with Promises and async/await',
                'Build interactive web applications',
                'Understand JavaScript frameworks'
            ],
            'target_audience' => ['Web developers', 'Frontend developers'],
            'language' => 'English',
            'certificate_available' => true,
            'max_students' => 1500,
            'enrollment_count' => 0,
            'rating' => 0,
            'review_count' => 0,
        ]);
    }

    private function createMLCourse()
    {
        Course::create([
            'title' => 'Machine Learning with Python',
            'description' => 'Complete machine learning course covering algorithms, data preprocessing, model evaluation, and real-world projects.',
            'slug' => 'machine-learning-with-python',
            'category' => 'Data Science',
            'difficulty_level' => 'advanced',
            'duration' => 80,
            'price' => 149.99,
            'instructor_id' => 'instructor_4',
            'thumbnail' => 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop',
            'banner_image' => 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=400&fit=crop',
            'status' => 'published',
            'is_featured' => true,
            'is_published' => true,
            'prerequisites' => ['Python programming', 'Basic statistics', 'Linear algebra'],
            'learning_objectives' => [
                'Master machine learning algorithms',
                'Build predictive models',
                'Work with real datasets',
                'Deploy ML models to production'
            ],
            'target_audience' => ['Data scientists', 'Software engineers', 'Researchers'],
            'language' => 'English',
            'certificate_available' => true,
            'max_students' => 500,
            'enrollment_count' => 0,
            'rating' => 0,
            'review_count' => 0,
        ]);
    }

    private function createDesignCourse()
    {
        Course::create([
            'title' => 'Modern Web Design Masterclass',
            'description' => 'Learn modern web design principles, UI/UX best practices, responsive design, and design tools.',
            'slug' => 'modern-web-design-masterclass',
            'category' => 'Design',
            'difficulty_level' => 'beginner',
            'duration' => 35,
            'price' => 69.99,
            'instructor_id' => 'instructor_5',
            'thumbnail' => 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop',
            'banner_image' => 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=400&fit=crop',
            'status' => 'published',
            'is_featured' => true,
            'is_published' => true,
            'prerequisites' => ['Basic computer skills'],
            'learning_objectives' => [
                'Master design principles and color theory',
                'Create responsive web layouts',
                'Use modern design tools',
                'Build user-friendly interfaces'
            ],
            'target_audience' => ['Designers', 'Web developers', 'Entrepreneurs'],
            'language' => 'English',
            'certificate_available' => true,
            'max_students' => 800,
            'enrollment_count' => 0,
            'rating' => 0,
            'review_count' => 0,
        ]);
    }
}

