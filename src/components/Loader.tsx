import React from 'react';

const Loader: React.FC = () => (
  <div className="flex justify-center items-center h-64">
    <div className="relative">
      <div className="w-20 h-20 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      <img src="/pokeball.svg" alt="Loading..." className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-10 w-10" />
    </div>
  </div>
);

export default Loader;
