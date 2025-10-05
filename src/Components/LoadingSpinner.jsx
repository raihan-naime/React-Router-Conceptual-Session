import React from 'react';
import { BarLoader, PacmanLoader } from 'react-spinners';

const LoadingSpinner = () => {
    return (
        <div className='flex w-full justify-center items-center mt-5 min-h-[calc(100vh-285px)]'>
            {/* <BarLoader></BarLoader> */}
            <PacmanLoader color={'red'}></PacmanLoader>



        </div>
    );
};

export default LoadingSpinner;