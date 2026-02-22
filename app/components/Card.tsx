import React from 'react'

const Card = () => {
    return (


        <div className="relative w-full max-w-sm aspect-square border border-black/10 p-8 flex flex-col justify-between bg-white/50  transition-all duration-200 hover:-translate-y-[3px] hover:shadow-[0_6px_12px_rgba(0,0,0,0.08)] backdrop-blur-sm shadow-[0_0_40px_-15px_rgba(0,0,0,0.1)]">
            <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-orange1" />
            <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-orange1" />
            <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-orange1" />
            <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-orange1" />
            <div className="space-y-4">
                <div className="h-px w-full bg-linear-to-r from-orange1/20 to-transparent" />
                <div className="h-px w-2/3 bg-linear-to-r from-orange1/10 to-transparent" />
                <div className="h-px w-1/3 bg-linear-to-r from-orange1/5 to-transparent" />
                <h2 className='text-[40px] font-fjalla-one text-left text-black leading-12 tracking-normal'>Myntra </h2>
            </div>
            <div className="  font-fira-sans text-[16px]  text-black/70 space-y-2">
                <div className="flex font-fira-sans justify-between border-b border-black/5 pb-1">
                    <span className=''>SDE Intern</span>

                    {/* <span className="text-black font-bold font-fira-sans">OPERATIONAL</span> */}
                </div>
                <div className="flex justify-between border-b border-black/5 pb-1">
                    <span>IIIT Surat</span>
                    {/* <span className="text-black font-bold">1 ACTIVE</span> */}
                </div>
                <div className="flex justify-between border-b border-black/5 pb-1">
                    <span>8th Dec, 25</span>
                    {/* <span className="text-black font-bold">UDIT AKHOURI</span> */}
                </div>
            </div>
        </div>



    )
}

export default Card