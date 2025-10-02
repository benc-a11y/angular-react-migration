import { Component, PropTypes } from 'react';
import CommentService from './CommentService/reactService';
import AuthorService from './AuthorService/reactService';

export default class ServiceProvider extends Component {
    constructor(props) {
        super(props);
        this.commentService = new CommentService();
        this.authorService = new AuthorService();
        this.state = {
            authorsLoaded: false,
        };
    }

    getChildContext() {
        return {
            commentService: this.commentService,
            authorService: this.authorService,
        };
    }

    componentDidMount() {
        this.authorService.queryAuthors().then(() => {
            this.setState({ authorsLoaded: true });
        });
    }

    render() {
        if (!this.state.authorsLoaded) {
            return null;
        }
        return this.props.children;
    }
}

ServiceProvider.childContextTypes = {
    commentService: PropTypes.object,
    authorService: PropTypes.object,
};
