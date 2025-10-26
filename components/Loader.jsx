import React from "react";

const Loader = () => (
    <div className='flex justify-center items-center h-screen'>
        <svg className='loader-svg' viewBox='25 25 50 50'>
            <circle
                className='loader-circle'
                r='20'
                cy='50'
                cx='50'
            ></circle>
        </svg>
    </div>
);

export default Loader;