import React, { memo } from 'react';

function NoResults({ hasPhrases }) {
  return (
    <div className="text-center py-20 px-5 text-white">
      {hasPhrases ? (
        <>
          <h3 className='font-bold'>No results found</h3>
          <p>Try another search</p>
        </>
      ) : (
        <>
          <h3 className='font-bold'>No phrases added yet</h3>
          <p>Be the first one adding your phrase</p>
        </>
      )}
    </div>
  );
}

export default memo(NoResults);

