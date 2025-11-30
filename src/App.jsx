import { useState } from 'react';
import { Header } from './components/Header';
import { SearchBar } from './components/SearchBar';
import { BookGrid } from './components/BookGrid';
import { BookModal } from './components/BookModel';
import { EmptyState } from './components/EmptyState';
import { fetchBooks } from './services/openLibraryApi';
import { ThemeProvider } from './contexts/ThemeContext';

function AppContent() {
    const [books, setBooks] = useState([]);
    const [selectedBook, setSelectedBook] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [isLoadingMore, setIsLoadingMore] = useState(false);
    const [hasSearched, setHasSearched] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalCount, setTotalCount] = useState(0);
    const [currentQuery, setCurrentQuery] = useState('');
    const [currentSearchType, setCurrentSearchType] = useState('title');

    const ITEMS_PER_PAGE = 20;

    const handleSearch = async (query, type) => {
        setIsLoading(true);
        setHasSearched(true);
        setCurrentPage(1);
        setCurrentQuery(query);
        setCurrentSearchType(type);
        try {
            const result = await fetchBooks(query, type, 1, ITEMS_PER_PAGE);
            setBooks(result.books);
            setTotalCount(result.totalCount);
        } catch (error) {
            console.error('Search failed:', error);
            setBooks([]);
            setTotalCount(0);
        } finally {
            setIsLoading(false);
        }
    };

    const handleLoadMore = async () => {
        setIsLoadingMore(true);
        try {
            const nextPage = currentPage + 1;
            const result = await fetchBooks(
                currentQuery,
                currentSearchType,
                nextPage,
                ITEMS_PER_PAGE
            );
            setBooks((prev) => [...prev, ...result.books]);
            setCurrentPage(nextPage);
        } catch (error) {
            console.error('Load more failed:', error);
        } finally {
            setIsLoadingMore(false);
        }
    };

    const hasMore = books.length < totalCount;

    const handleReset = () => {
        setHasSearched(false);
        setBooks([]);
        setCurrentQuery('');
        setTotalCount(0);
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
            <Header onReset={handleReset} />

            <main className="container mx-auto">
                <SearchBar onSearch={handleSearch} isLoading={isLoading} />

                {!hasSearched ? (
                    <EmptyState onBookClick={setSelectedBook} />
                ) : (
                    <BookGrid
                        books={books}
                        onBookClick={setSelectedBook}
                        isLoading={isLoading}
                        onLoadMore={handleLoadMore}
                        hasMore={hasMore}
                        isLoadingMore={isLoadingMore}
                    />
                )}
            </main>

            <BookModal book={selectedBook} onClose={() => setSelectedBook(null)} />
        </div>
    );
}

function App() {
    return (
        <ThemeProvider>
            <AppContent />
        </ThemeProvider>
    );
}

export default App;
