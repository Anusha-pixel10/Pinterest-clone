import React from 'react'
import { Link } from 'react-router-dom'

const PinCard = ({ pin }) => {
    return (
        <div className="p-4 w-full sm:w-1/2 md:w-1/3 lg:w-1/4">
            <div className="relative group rounded-lg overflow-hidden shadow bg-white">
                {/*image wrapper*/}
                <div className="w-full h-64">
                    <img
                        src={pin.image.url}
                        alt="pin"
                        className="w-full h-full object-cover"
                    />
                </div>
                {/*overlay*/}
                <div className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/50 transition duration-300">
                    <Link
                        to={`/pin/${pin._id}`}
                        className="bg-red-600 text-white px-4 py-2 rounded-full opacity-0 group-hover:opacity-100 transition duration-300"
                    >
                        View Pin
                    </Link>
                </div>

            </div>
        </div>
    )
}

export default PinCard