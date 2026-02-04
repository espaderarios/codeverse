import { notFound } from 'next/navigation';
import { languages } from '@/data/languages';
import Link from 'next/link';
import PracticeExerciseEditor from '@/components/PracticeExerciseEditor';

interface PageProps {
  params: Promise<{
    id: string;
    lessonId: string;
  }>;
}

export default async function LessonPage({ params }: PageProps) {
  const { id, lessonId } = await params;
  const language = languages.find(lang => lang.id === id);
  
  if (!language) {
    notFound();
  }

  // Find the lesson across all roadmap levels and topics
  let lesson = null;
  let lessonContext = null;

  for (const level of language.roadmap) {
    for (const topic of level.topics) {
      const foundLesson = topic.lessons.find(l => l.id === lessonId);
      if (foundLesson) {
        lesson = foundLesson;
        lessonContext = { level: level.level, topic: topic.title };
        break;
      }
    }
    if (lesson) break;
  }

  if (!lesson) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <header className="bg-white dark:bg-gray-800 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href={`/languages/${id}`} className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300">
                ← Back to {language.name}
              </Link>
              <span className="text-gray-400">|</span>
              <span className="text-sm text-gray-600 dark:text-gray-300">
                {lessonContext?.level} • {lessonContext?.topic}
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-2xl">{language.icon}</span>
              <h1 className="text-xl font-bold text-gray-900 dark:text-white">{language.name}</h1>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            {lesson.title}
          </h1>
          
          <div className="prose prose-lg dark:prose-invert max-w-none mb-8">
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              {lesson.content}
            </p>
          </div>

          {lesson.codeExamples && lesson.codeExamples.length > 0 && (
            <div className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
                Code Examples
              </h2>
              <div className="space-y-6">
                {lesson.codeExamples.map((example, index) => (
                  <div key={index} className="bg-gray-50 dark:bg-gray-700 rounded-lg p-6">
                    <div className="mb-4">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200">
                        {example.language}
                      </span>
                    </div>
                    <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto mb-4">
                      <code>{example.code}</code>
                    </pre>
                    <p className="text-gray-600 dark:text-gray-300">
                      <strong>Explanation:</strong> {example.explanation}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {lesson.practiceExercises && lesson.practiceExercises.length > 0 && (
            <div className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
                Practice Exercises
              </h2>
              <div className="space-y-6">
                {lesson.practiceExercises.map((exercise, index) => (
                  <div key={index} className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-6 border border-blue-200 dark:border-blue-800">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                      Exercise {index + 1}: {exercise.title}
                    </h3>
                    <p className="text-gray-700 dark:text-gray-300 mb-4">
                      {exercise.description}
                    </p>
                    
                    <div className="mb-4">
                      <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-2">
                        Starter Code:
                      </h4>
                      <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto">
                        <code>{exercise.starterCode}</code>
                      </pre>
                    </div>

                    {exercise.hints && exercise.hints.length > 0 && (
                      <div className="mb-4">
                        <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-2">
                          Hints:
                        </h4>
                        <ul className="list-disc list-inside space-y-1 text-gray-600 dark:text-gray-300">
                          {exercise.hints.map((hint, hintIndex) => (
                            <li key={hintIndex}>{hint}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <details className="mt-4">
                      <summary className="cursor-pointer text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 font-medium">
                        View Solution
                      </summary>
                      <div className="mt-3">
                        <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto">
                          <code>{exercise.solution}</code>
                        </pre>
                      </div>
                    </details>

                    <PracticeExerciseEditor
                      exercise={exercise}
                      languageId={language.id}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex justify-between items-center pt-8 border-t border-gray-200 dark:border-gray-600">
            <div className="text-sm text-gray-600 dark:text-gray-300">
              Complete this lesson to continue your learning journey!
            </div>
            <Link
              href={`/languages/${id}`}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
            >
              Back to {language.name} Lessons
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}

export async function generateStaticParams() {
  const params: Array<{ id: string; lessonId: string }> = [];
  
  languages.forEach((language) => {
    language.roadmap.forEach((level) => {
      level.topics.forEach((topic) => {
        topic.lessons.forEach((lesson) => {
          params.push({
            id: language.id,
            lessonId: lesson.id,
          });
        });
      });
    });
  });
  
  return params;
}
