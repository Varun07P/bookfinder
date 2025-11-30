import { BookCard } from './BookCard';
import { useState, useEffect } from 'react';

export const EmptyState = ({ onBookClick }) => {
    const [books, setBooks] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isLoadingMore, setIsLoadingMore] = useState(false);
    const [offset, setOffset] = useState(0);

    const fetchFeatured = async (currentOffset) => {
        try {
            const response = await fetch(
                `https://openlibrary.org/search.json?subject=fiction&has_cover=true&limit=20&offset=${currentOffset}`
            );
            const data = await response.json();
            return data.docs || [];
        } catch (error) {
            console.error('Error loading featured books:', error);
            return [];
        }
    };

    useEffect(() => {
        const loadInitial = async () => {
            setIsLoading(true);
            const initialBooks = await fetchFeatured(0);
            setBooks(initialBooks);
            setOffset(20);
            setIsLoading(false);
        };
        loadInitial();
    }, []);

    const handleLoadMore = async () => {
        setIsLoadingMore(true);
        const newBooks = await fetchFeatured(offset);
        setBooks(prev => [...prev, ...newBooks]);
        setOffset(prev => prev + 20);
        setIsLoadingMore(false);
    };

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

    return (
        <div className="space-y-8 px-4 sm:px-6 lg:px-8 py-8">
            <div className="text-center">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2">
                    Discover Featured Books
                </h2>
                <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                    Explore popular selections from our collection. Search or browse below to find your next favorite read.
                </p>
            </div>

            {books.length > 0 && (
                <div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
                        {books.map((book, index) => (
                            <BookCard key={`${book.key}-${index}`} book={book} onClick={onBookClick} />
                        ))}
                    </div>
                    <div className="flex justify-center mt-8">
                        <button
                            onClick={handleLoadMore}
                            disabled={isLoadingMore}
                            className="px-8 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 dark:disabled:bg-gray-600 text-white rounded-lg font-medium transition-colors"
                        >
                            {isLoadingMore ? 'Loading...' : 'Load More Books'}
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};
