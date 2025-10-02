const COMMENTS_URI = 'http://localhost:3004/comments';

export default class CommentService {
    constructor() {
        this.comments = [];
    }

    queryComments() {
        return fetch(COMMENTS_URI)
            .then(resp => resp.json())
            .then(data => this.setComments(data));
    }

    getComments() {
        return this.comments;
    }

    setComments(comments) {
        this.comments = comments;
        return comments;
    }
}
