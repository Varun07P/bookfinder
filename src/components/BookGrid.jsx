import { BookCard } from './BookCard';
import { BookOpen } from 'lucide-react';

export const BookGrid = ({
    books,
    onBookClick,
    isLoading,
    onLoadMore,
    hasMore,
    isLoadingMore,
}) => {
    if (isLoading) {
        return (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6 px-4 sm:px-6 lg:px-8 py-8">
                {Array.from({ length: 10 }).map((_, i) => (
                    <div key={i} className="animate-pulse">
                        <div className="aspect-[3/4] bg-gray-200 dark:bg-gray-700 rounded-lg mb-4"></div>
                        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded mb-2"></div>
                        <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
                    </div>
                ))}
            </div>
        );
    }

    if (books.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-20 px-4">
                <BookOpen className="w-20 h-20 text-gray-300 dark:text-gray-600 mb-4" />
                <p className="text-xl text-gray-500 dark:text-gray-400 text-center">
                    No books found. Try a different search.
                </p>
            </div>
        );
    }

    return (
        <div className="px-4 sm:px-6 lg:px-8 py-8">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
                Found {books.length} {books.length === 1 ? 'book' : 'books'}
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
                {books.map((book) => (
                    <BookCard key={book.key} book={book} onClick={onBookClick} />
                ))}
            </div>

            {onLoadMore && hasMore && (
                <div className="flex justify-center mt-10">
                    <button
                        onClick={onLoadMore}
                        disabled={isLoadingMore}
                        className="px-8 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 dark:disabled:bg-gray-600 text-white rounded-lg font-medium transition-colors"
                    >
                        {isLoadingMore ? 'Loading...' : 'Load More Books'}
                    </button>
                </div>
            )}
        </div>
    );
};
