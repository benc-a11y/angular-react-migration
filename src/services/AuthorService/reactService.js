const AUTHOR_URI = 'http://localhost:3004/authors';

export default class AuthorService {
    constructor() {
        this.authors = {};
    }

    queryAuthors() {
        return fetch(AUTHOR_URI)
            .then((resp) => resp.json())
            .then((data) => this.setAuthors(data));
    }

    setAuthors(authors) {
        this.authors = authors.reduce((authorMap, author) => {
            authorMap[author.id] = author;
            return authorMap;
        }, this.authors);
        return authors;
    }

    getAuthor(id) {
        return this.authors[id];
    }
}
