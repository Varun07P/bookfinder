import { Book as BookIcon, Calendar, User } from 'lucide-react';
import { getCoverUrl } from '../services/openLibraryApi';
import { useState } from 'react';

export const BookCard = ({ book, onClick }) => {
    const [imageError, setImageError] = useState(false);
    const coverUrl = book.cover_i ? getCoverUrl(book.cover_i, 'M') : null;

    return (
        <article
            onClick={() => onClick(book)}
            className="group bg-white dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer border border-gray-200 dark:border-gray-700 hover:border-blue-400 dark:hover:border-blue-500"
        >
            <div className="aspect-[3/4] bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-800 relative overflow-hidden">
                {coverUrl && !imageError ? (
                    <img
                        src={coverUrl}
                        alt={book.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        onError={() => setImageError(true)}
                        loading="lazy"
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center">
                        <BookIcon className="w-16 h-16 text-gray-400 dark:text-gray-600" />
                    </div>
                )}
            </div>

            <div className="p-4 space-y-2">
                <h3 className="font-semibold text-gray-900 dark:text-white line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {book.title}
                </h3>

                {book.author_name && book.author_name.length > 0 && (
                    <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                        <User className="w-4 h-4 flex-shrink-0" />
                        <span className="line-clamp-1">{book.author_name[0]}</span>
                    </div>
                )}

                {book.first_publish_year && (
                    <div className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-500">
                        <Calendar className="w-4 h-4 flex-shrink-0" />
                        <span>{book.first_publish_year}</span>
                    </div>
                )}
            </div>
        </article>
    );
};
