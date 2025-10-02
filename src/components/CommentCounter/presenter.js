import React, { PropTypes } from 'react';

const CommentCounter = ({ comments }) => {
    const count = comments ? comments.length : 0;
    return (
        <div style={{ padding: '10px', backgroundColor: '#f0f0f0', marginBottom: '10px' }}>
            Total Comments: { count }
        </div>
    );
};

CommentCounter.propTypes = {
    comments: PropTypes.array.isRequired,
};

export default CommentCounter;
