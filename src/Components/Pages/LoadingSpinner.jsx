import React from 'react';

const LoadingSpinner = () => {
  return (
    <div className='flex justify-center items-center mt-10 mx-auto'>
      <div>
        <span className="loading loading-bars loading-xl"></span>
      </div>
    </div>
  );
};

export default LoadingSpinner;