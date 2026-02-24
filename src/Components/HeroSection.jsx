import React from 'react'
import HeroImage from '../assets/Heroimg.png'
export default function HeroSection() {
    return (
        <div className="min-h-screen bg-black dark:bg-white flex items-center justify-center py-20 text-center w-full">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-18 items-center">
                
                {/* Left Side - Cricket Image */}
                <div className="flex justify-center lg:justify-start">
                    <img 
                        src={HeroImage} 
                        alt="Cricket News" 
                        className="rounded-xl shadow-2xl w-full lg:w-[120%] lg:max-w-none lg:scale-110 lg:ms-14"
                    />
                </div>

                {/* Right Side - Text Content */}
                <div className="text-center lg:text-left space-y-6 ps-8 lg:ps-16 ms-10">
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white dark:text-gray-400">
                        PlayGround
                    </h1>
                    <p className="text-lg lg:text-xl text-gray-400 dark:text-gray-600 max-w-lg mx-auto lg:mx-0">
                        Your ultimate destination for football news, updates, and series coverage. Stay connected with the latest in the world of football.
                    </p>
                    <button className="bg-white dark:bg-black text-black dark:text-white px-8 py-4 rounded-lg font-semibold text-lg hover:opacity-90 transition-opacity duration-300 shadow-xl">
                        View Series
                    </button>
                </div>

            </div>
        </div>
    )
}