import { Search } from 'lucide-react';
import { useState } from 'react';

export const SearchBar = ({ onSearch, isLoading }) => {
    const [query, setQuery] = useState('');
    const [searchType, setSearchType] = useState('title');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (query.trim()) {
            onSearch(query.trim(), searchType);
        }
    };

    return (

        <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="flex flex-col sm:flex-row gap-3">
                    <div className="relative flex-1">
                        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                            type="text"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder={`Search by ${searchType}...`}
                            className="w-full pl-12 pr-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                            disabled={isLoading}
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading || !query.trim()}
                        className="px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 dark:disabled:bg-gray-600 text-white rounded-lg font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900"
                    >
                        {isLoading ? 'Searching...' : 'Search'}
                    </button>
                </div>

                <div className="flex items-center space-x-4">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Search by:</span>
                    <label className="flex items-center space-x-2 cursor-pointer">
                        <input
                            type="radio"
                            value="title"
                            checked={searchType === 'title'}
                            onChange={(e) => setSearchType(e.target.value)}
                            className="w-4 h-4 text-blue-600 focus:ring-blue-500"
                        />
                        <span className="text-sm text-gray-700 dark:text-gray-300">Title</span>
                    </label>
                    <label className="flex items-center space-x-2 cursor-pointer">
                        <input
                            type="radio"
                            value="author"
                            checked={searchType === 'author'}
                            onChange={(e) => setSearchType(e.target.value)}
                            className="w-4 h-4 text-blue-600 focus:ring-blue-500"
                        />
                        <span className="text-sm text-gray-700 dark:text-gray-300">Author</span>
                    </label>
                </div>
            </form>
        </div>
    );
};
