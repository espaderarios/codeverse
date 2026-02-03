import React from 'react';
import { Lesson, CodeExample, PracticeExercise } from '@/data/languages';

interface LessonTemplateProps {
  lesson: Lesson;
  languageName: string;
  languageIcon: string;
  onNextLesson?: () => void;
  onPreviousLesson?: () => void;
  hasNextLesson?: boolean;
  hasPreviousLesson?: boolean;
}

const CodeExampleBlock: React.FC<{ example: CodeExample }> = ({ example }) => {
  return (
    <div className="bg-gray-900 rounded-lg p-4 my-4">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-gray-400">{example.language}</span>
        <button
          onClick={() => navigator.clipboard.writeText(example.code)}
          className="text-sm text-gray-400 hover:text-white transition-colors"
        >
          Copy
        </button>
      </div>
      <pre className="text-sm text-gray-100 overflow-x-auto">
        <code>{example.code}</code>
      </pre>
      <p className="mt-3 text-sm text-gray-300 italic">{example.explanation}</p>
    </div>
  );
};

const PracticeExerciseBlock: React.FC<{ exercise: PracticeExercise }> = ({ exercise }) => {
  const [showSolution, setShowSolution] = React.useState(false);
  const [showHints, setShowHints] = React.useState(false);

  return (
    <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-6 my-4">
      <h4 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-2">
        📝 Practice Exercise: {exercise.title}
      </h4>
      <p className="text-gray-700 dark:text-gray-300 mb-4">{exercise.description}</p>
      
      <div className="bg-gray-900 rounded-lg p-4 mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-400">Starter Code</span>
          <button
            onClick={() => navigator.clipboard.writeText(exercise.starterCode)}
            className="text-sm text-gray-400 hover:text-white transition-colors"
          >
            Copy
          </button>
        </div>
        <pre className="text-sm text-gray-100 overflow-x-auto">
          <code>{exercise.starterCode}</code>
        </pre>
      </div>

      <div className="flex gap-3 mb-4">
        <button
          onClick={() => setShowHints(!showHints)}
          className="px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition-colors text-sm"
        >
          {showHints ? 'Hide' : 'Show'} Hints ({exercise.hints.length})
        </button>
        <button
          onClick={() => setShowSolution(!showSolution)}
          className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors text-sm"
        >
          {showSolution ? 'Hide' : 'Show'} Solution
        </button>
      </div>

      {showHints && (
        <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4 mb-4">
          <h5 className="font-semibold text-yellow-900 dark:text-yellow-100 mb-2">💡 Hints:</h5>
          <ul className="list-disc list-inside space-y-1">
            {exercise.hints.map((hint, index) => (
              <li key={index} className="text-sm text-yellow-800 dark:text-yellow-200">{hint}</li>
            ))}
          </ul>
        </div>
      )}

      {showSolution && (
        <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <h5 className="font-semibold text-green-900 dark:text-green-100">✅ Solution:</h5>
            <button
              onClick={() => navigator.clipboard.writeText(exercise.solution)}
              className="text-sm text-green-600 dark:text-green-400 hover:text-green-700 dark:hover:text-green-300"
            >
              Copy
            </button>
          </div>
          <pre className="text-sm text-gray-800 dark:text-gray-200 overflow-x-auto">
            <code>{exercise.solution}</code>
          </pre>
        </div>
      )}
    </div>
  );
};

export const LessonTemplate: React.FC<LessonTemplateProps> = ({
  lesson,
  languageName,
  languageIcon,
  onNextLesson,
  onPreviousLesson,
  hasNextLesson,
  hasPreviousLesson
}) => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <span className="text-2xl">{languageIcon}</span>
              <div>
                <h1 className="text-xl font-semibold text-gray-900 dark:text-white">{languageName}</h1>
                <p className="text-sm text-gray-500 dark:text-gray-400">{lesson.title}</p>
              </div>
            </div>
            <nav className="flex items-center space-x-4">
              {hasPreviousLesson && (
                <button
                  onClick={onPreviousLesson}
                  className="px-4 py-2 text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors"
                >
                  ← Previous
                </button>
              )}
              {hasNextLesson && (
                <button
                  onClick={onNextLesson}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
                >
                  Next Lesson →
                </button>
              )}
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <article className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
          <div className="prose prose-lg dark:prose-invert max-w-none">
            <div className="text-gray-800 dark:text-gray-200 leading-relaxed">
              {lesson.content.split('\n').map((paragraph, index) => (
                <p key={index} className="mb-4">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          {lesson.codeExamples.map((example, index) => (
            <CodeExampleBlock key={index} example={example} />
          ))}

          {lesson.practiceExercises && lesson.practiceExercises.length > 0 && (
            <div className="mt-8">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Practice Exercises</h3>
              {lesson.practiceExercises.map((exercise, index) => (
                <PracticeExerciseBlock key={index} exercise={exercise} />
              ))}
            </div>
          )}

          <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <button className="px-4 py-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors">
                  📚 Bookmark Lesson
                </button>
                <button className="px-4 py-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors">
                  💬 Discuss
                </button>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400">
                <span>Mark as complete</span>
                <input
                  type="checkbox"
                  className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                />
              </div>
            </div>
          </div>
        </article>
      </main>
    </div>
  );
};
