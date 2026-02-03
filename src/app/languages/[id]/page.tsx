import { notFound } from 'next/navigation';
import { languages } from '@/data/languages';
import Link from 'next/link';

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function LanguagePage({ params }: PageProps) {
  const { id } = await params;
  const language = languages.find(lang => lang.id === id);

  if (!language) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <header className="bg-white dark:bg-gray-800 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300">
              ← Back to Home
            </Link>
            <div className="flex items-center space-x-4">
              <span className="text-3xl">{language.icon}</span>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">{language.name}</h1>
              <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${language.color} text-white`}>
                {language.difficulty}
              </span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 mb-8">
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">{language.description}</p>

          {language.roadmap.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 dark:text-gray-400 text-lg">Lessons are being created for {language.name}...</p>
              <p className="text-gray-400 dark:text-gray-500 mt-2">Check back soon for comprehensive learning content!</p>
            </div>
          ) : (
            <div className="space-y-12">
              {language.roadmap.map((level, levelIndex) => (
                <div key={levelIndex} className="border-l-4 border-blue-500 pl-8">
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 capitalize">
                    {level.level} Level
                  </h2>
                  
                  <div className="space-y-8">
                    {level.topics.map((topic, topicIndex) => (
                      <div key={topicIndex} className="bg-gray-50 dark:bg-gray-700 rounded-lg p-6">
                        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                          {topic.title}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-300 mb-6">{topic.description}</p>
                        
                        <div className="space-y-4">
                          {topic.lessons.map((lesson, lessonIndex) => (
                            <Link
                              key={lessonIndex}
                              href={`/languages/${language.id}/lessons/${lesson.id}`}
                              className="block bg-white dark:bg-gray-600 rounded-lg p-4 hover:shadow-md transition-shadow border border-gray-200 dark:border-gray-500"
                            >
                              <div className="flex items-center justify-between">
                                <div>
                                  <h4 className="text-lg font-medium text-gray-900 dark:text-white">
                                    {lesson.title}
                                  </h4>
                                  <p className="text-sm text-gray-600 dark:text-gray-300 mt-1 line-clamp-2">
                                    {lesson.content.substring(0, 100)}...
                                  </p>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <span className="text-blue-600 dark:text-blue-400">
                                    Start Lesson →
                                  </span>
                                </div>
                              </div>
                            </Link>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export async function generateStaticParams() {
  return languages.map((language) => ({
    id: language.id,
  }));
}
