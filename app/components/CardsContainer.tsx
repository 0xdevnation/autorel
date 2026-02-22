import React from 'react'
import Card from './Card'

const CardsContainer = () => {
    return (
        <section
            id="feature"
            className="relative bg-white w-full py-20 pt-36  text-center font-['Space_Grotesk',sans-serif]  max-[480px]:py-12 max-[480px]:px-5"
        >
            {/* <div className='absolute inset-0'> */}
            {/* <div className='w-full top-2 h-1  sticky'> */}
            <div className='sticky top-10'>
                <div className="pointer-events-none absolute w-[18rem] h-72 -left-0 top-16 bg-[rgba(245,93,29,1)] blur-[120px] opacity-70" />
                {/* </div> */}
                {/* <div className='w-full top-2 h-1  sticky'> */}

                <div className="pointer-events-none absolute w-[18rem] h-72 -right-0 top-24 bg-[rgba(245,93,29,1)] blur-[120px] opacity-70" />
                {/* </div> */}
                {/* </div> */}
            </div>
            <div className='flex flex-wrap justify-center  items-center gap-5'>

                <Card />
                <Card />
                <Card />
                <Card />
                <Card />
                <Card />
                <Card />
                <Card />
                <Card />
                <Card />
                <Card />
                <Card />
            </div>
        </section>
    )
}

export default CardsContainer