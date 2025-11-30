export const fetchBooks = async (
    query,
    type = 'title',
    page = 1,
    limit = 20
) => {
    try {
        const offset = (page - 1) * limit;
        const response = await fetch(
            `https://openlibrary.org/search.json?${type}=${encodeURIComponent(query)}&limit=${limit}&offset=${offset}`
        );
        const data = await response.json();

        let results = data.docs;

        if (type === 'author') {
            results = results.filter((book) =>
                book.author_name?.some((name) =>
                    name.toLowerCase().includes(query.toLowerCase())
                )
            );
        }

        if (type === 'title') {
            results = results.filter((book) =>
                book.title?.toLowerCase().includes(query.toLowerCase())
            );
        }

        return {
            books: results,
            totalCount: data.numFound,
        };
    } catch (error) {
        console.error('Error fetching books:', error);
        return { books: [], totalCount: 0 };
    }
};

export const fetchFeaturedBooks = async () => {
    try {
        const queries = ['fantasy', 'science fiction', 'mystery', 'romance'];
        const allBooks = [];

        for (const query of queries) {
            const response = await fetch(
                `https://openlibrary.org/search.json?title=${encodeURIComponent(query)}&limit=5`
            );
            const data = await response.json();
            allBooks.push(...data.docs.filter((book) => book.cover_i));
        }

        return allBooks.slice(0, 20).sort(() => Math.random() - 0.5);
    } catch (error) {
        console.error('Error fetching featured books:', error);
        return [];
    }
};

export const getCoverUrl = (coverId, size = 'M') => {
    return `https://covers.openlibrary.org/b/id/${coverId}-${size}.jpg`;
};

export const getBookDetails = async (workKey) => {
    try {
        const response = await fetch(`https://openlibrary.org${workKey}.json`);
        return await response.json();
    } catch (error) {
        console.error('Error fetching book details:', error);
        return null;
    }
};
