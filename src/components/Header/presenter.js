import React, { PropTypes } from 'react';

const Header = ({ title }) => (
    <h3>{ title }</h3>
);

Header.propTypes = {
    title: PropTypes.string.isRequired,
};

export default Header;
