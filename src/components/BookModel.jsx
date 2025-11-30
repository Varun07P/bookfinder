import { X, Calendar, User, BookOpen, Globe, FileText } from 'lucide-react';
import { getCoverUrl } from '../services/openLibraryApi';
import { useState, useEffect } from 'react';

export const BookModal = ({ book, onClose }) => {
    const [imageError, setImageError] = useState(false);

    useEffect(() => {
        if (book) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [book]);

    if (!book) return null;

    const coverUrl = book.cover_i ? getCoverUrl(book.cover_i, 'L') : null;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50 backdrop-blur-sm"
            onClick={onClose}
        >
            <div
                className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="sticky top-0 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4 flex items-center justify-between z-10">
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white">Book Details</h2>
                    <button
                        onClick={onClose}
                        className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                        aria-label="Close modal"
                    >
                        <X className="w-6 h-6 text-gray-600 dark:text-gray-400" />
                    </button>
                </div>

                <div className="p-6">
                    <div className="flex flex-col md:flex-row gap-8">
                        <div className="flex-shrink-0 mx-auto md:mx-0">
                            <div className="w-48 aspect-[3/4] bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-800 rounded-lg overflow-hidden shadow-lg">
                                {coverUrl && !imageError ? (
                                    <img
                                        src={coverUrl}
                                        alt={book.title}
                                        className="w-full h-full object-cover"
                                        onError={() => setImageError(true)}
                                    />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center">
                                        <BookOpen className="w-16 h-16 text-gray-400 dark:text-gray-600" />
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="flex-1 space-y-6">
                            <div>
                                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2">
                                    {book.title}
                                </h3>
                                {book.author_name && book.author_name.length > 0 && (
                                    <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-400">
                                        <User className="w-5 h-5" />
                                        <span className="text-lg">{book.author_name.join(', ')}</span>
                                    </div>
                                )}
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {book.first_publish_year && (
                                    <div className="flex items-center space-x-3 bg-gray-50 dark:bg-gray-700 rounded-lg p-3">
                                        <Calendar className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                                        <div>
                                            <p className="text-xs text-gray-500 dark:text-gray-400">First Published</p>
                                            <p className="font-semibold text-gray-900 dark:text-white">
                                                {book.first_publish_year}
                                            </p>
                                        </div>
                                    </div>
                                )}

                                {book.number_of_pages_median && (
                                    <div className="flex items-center space-x-3 bg-gray-50 dark:bg-gray-700 rounded-lg p-3">
                                        <FileText className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                                        <div>
                                            <p className="text-xs text-gray-500 dark:text-gray-400">Pages</p>
                                            <p className="font-semibold text-gray-900 dark:text-white">
                                                {book.number_of_pages_median}
                                            </p>
                                        </div>
                                    </div>
                                )}

                                {book.language && book.language.length > 0 && (
                                    <div className="flex items-center space-x-3 bg-gray-50 dark:bg-gray-700 rounded-lg p-3">
                                        <Globe className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                                        <div>
                                            <p className="text-xs text-gray-500 dark:text-gray-400">Languages</p>
                                            <p className="font-semibold text-gray-900 dark:text-white">
                                                {book.language.slice(0, 3).join(', ')}
                                            </p>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {book.publisher && book.publisher.length > 0 && (
                                <div>
                                    <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                        Publishers
                                    </h4>
                                    <p className="text-gray-600 dark:text-gray-400">
                                        {book.publisher.slice(0, 3).join(', ')}
                                    </p>
                                </div>
                            )}

                            {book.subject && book.subject.length > 0 && (
                                <div>
                                    <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                        Subjects
                                    </h4>
                                    <div className="flex flex-wrap gap-2">
                                        {book.subject.slice(0, 10).map((subject, index) => (
                                            <span
                                                key={index}
                                                className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-sm rounded-full"
                                            >
                                                {subject}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {book.isbn && book.isbn.length > 0 && (
                                <div>
                                    <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                        ISBN
                                    </h4>
                                    <p className="text-gray-600 dark:text-gray-400 font-mono text-sm">
                                        {book.isbn[0]}
                                    </p>
                                </div>
                            )}

                            <a
                                href={`https://openlibrary.org${book.key}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-block px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
                            >
                                View on Open Library
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
