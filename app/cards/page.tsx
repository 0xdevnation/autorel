import React from 'react'
import CardsContainer from '../components/CardsContainer'

const page = () => {
    return (
        <div className='bg-white flex flex-col justify-center items-center min-h-screen' >
            <CardsContainer />
            <div className='h-[200vh] w-full'></div>
        </div>
    )
}

export default page