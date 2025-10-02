import React, { Component, PropTypes } from 'react';
import Comment from '../Comment';

export default class CommentList extends Component {
    render() {
        const { authorService } = this.context;
        const toComment = (c, i) =>
            <Comment key={ i } comment={ c } author={ authorService.getAuthor(c.authorId) } />;

        return (
            <div>
                { this.props.comments.map(toComment) }
            </div>
        );
    }
}

CommentList.propTypes = {
    comments: PropTypes.array.isRequired,
};

CommentList.contextTypes = {
    authorService: PropTypes.object,
};
