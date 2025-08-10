import React from 'react';
import PropTypes from 'prop-types';

function TodoCount({ count }) {
  return (
    <span className="text-sm text-gray-700">
      {count} {count === 1 ? "item" : "items"} left
    </span>
  );
}

TodoCount.propTypes = {
  count: PropTypes.number.isRequired,
};

export default TodoCount;
