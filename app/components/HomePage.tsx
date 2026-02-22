import React from 'react'
import TheProblem from './TheProblem'
import BookNow from './BookNow'
import Toastboxes from './Toastboxes'

const HomePage = () => {
    return (
        <>
            <div className="min-h-screen bg-white font-space-grotesk">
                <div className="flex min-h-screen">
                    <div className="hidden lg:flex basis-[40%] max-h-screen relative">
                        <img
                            alt="Partner with Flashfire"
                            className="object-cover w-full h-full"
                            src="https://flashfirejobs.com/images/partnerWithFF.jpg"
                        />
                        <div className="absolute text-white ">
                            <h1 className="text-5xl font-bold leading-tight relative inline-block text-white mt-24 ml-12">
                                Partner with <br />
                                Flashfire to Find <br />
                                Top Talent, Fast.
                                <img
                                    alt="Flashfire Icon"
                                    className="absolute -top-2 left-70 right-0 w-15 h-15"
                                    src="https://flashfirejobs.com/images/character2.png"
                                />
                            </h1>

                        </div>
                    </div>
                    {/* right  */}
                    <div className="  basis-[60%] flex flex-col items-start justify-center   space-y-10  py-5 px-15 ">



                        <pre className="font-fira-sans text-[1.125rem]  self-start leading-[100%] tracking-tight text-black">I M A G I N E   T H I S . . .</pre>

                        <p className="font-fjalla-one text-[2.5rem] leading-[100%] tracking-tight text-black">
                            Amazon visited NIT Jamshedpur yesterday
                        </p>
                        <p className="font-fjalla-one text-[2.5rem] leading-[100%] tracking-tight text-black">
                            They'll be <span className="text-[#FF4400]"> visiting your campus </span> next week.
                        </p>

                        <p className="font-fira-sans text-xl leading-10 tracking-tight pr-14 text-black/80">Do you know which DSA patterns they repeated? Which topic 80% of
                            students failed on? How 12 students cleared in under 35 minutes while
                            200+ couldn't finish?</p>

                    </div>
                </div>

                <div className="bg-[#f9e8e0]  pt-8 min-h-[650px] flex justify-center items-center" >
                    <div className="w-[70%] mx-auto  flex flex-col gap-[0.05rem] items-center justify-center max-[768px]:w-full max-[768px]:p-2 max-[768px]:mb-4">
                        <div className="bg-white rounded-none py-4 px-6 text-center shadow-[0_1px_3px_rgba(0,0,0,0.08)] w-[90%] max-w-[90%] mx-auto mb-0">
                            <p className="text-[0.9rem] font-normal uppercase text-[#555] tracking-[0.05em] m-0">
                                Trusted by students and graduates from top global universities.
                            </p>
                        </div>
                        <div className="flex flex-col justify-start items-center overflow-x-auto overflow-y-hidden relative p-0 rounded-none w-[90%] max-w-[90%] mx-auto mt-0 scroll-smooth snap-x snap-mandatory [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] max-[768px]:max-w-[95%]">
                            <div className="flex items-center w-full justify-center gap-[0.05rem]   pl-0 pr-0">
                                <div className="flex-none bg-white border border-gray-200 rounded-md p-2.5 basis-1/3 h-20 flex flex-row items-center justify-start gap-2.5 shadow-[0_1px_3px_rgba(0,0,0,0.08)] transition-all duration-300 ease-in-out snap-start">
                                    <img
                                        alt="Harvard University"
                                        loading="lazy"
                                        width={60}
                                        height={40}
                                        decoding="async"
                                        data-nimg={1}
                                        className="object-contain w-auto max-w-[50px] h-8 max-h-8 flex-shrink-0 max-[768px]:h-8"
                                        src="https://www.google.com/s2/favicons?domain=harvard.edu&sz=128"
                                        style={{}}
                                        data-attempts={3}
                                    />
                                    <p className="text-black text-[0.8rem] font-medium text-left leading-[1.3] m-0 p-0 whitespace-nowrap flex-1">
                                        Harvard University
                                    </p>
                                </div>
                                <div className="flex-none bg-white border border-gray-200 rounded-md p-2.5 basis-1/3 h-20 flex flex-row items-center justify-start gap-2.5 shadow-[0_1px_3px_rgba(0,0,0,0.08)] transition-all duration-300 ease-in-out snap-start">
                                    <img
                                        alt="Stanford University"
                                        loading="lazy"
                                        width={60}
                                        height={40}
                                        decoding="async"
                                        data-nimg={1}
                                        className="object-contain w-auto max-w-[50px] h-8 max-h-8 flex-shrink-0 max-[768px]:h-8"
                                        src="https://www.google.com/s2/favicons?domain=stanford.edu&sz=128"
                                        style={{}}
                                        data-attempts={3}
                                    />
                                    <p className="text-black text-[0.8rem] font-medium text-left leading-[1.3] m-0 p-0 whitespace-nowrap flex-1">
                                        Stanford University
                                    </p>
                                </div>
                                <div className="flex-none bg-white border border-gray-200 rounded-md p-2.5 basis-1/3 h-20 flex flex-row items-center justify-start gap-2.5 shadow-[0_1px_3px_rgba(0,0,0,0.08)] transition-all duration-300 ease-in-out snap-start">
                                    <img
                                        alt="UC Berkeley"
                                        loading="lazy"
                                        width={60}
                                        height={40}
                                        decoding="async"
                                        data-nimg={1}
                                        className="object-contain w-auto max-w-[50px] h-8 max-h-8 flex-shrink-0 max-[768px]:h-8"
                                        src="https://www.google.com/s2/favicons?domain=berkeley.edu&sz=128"
                                        style={{}}
                                        data-attempts={3}
                                    />
                                    <p className="text-black text-[0.8rem] font-medium text-left leading-[1.3] m-0 p-0 whitespace-nowrap flex-1">
                                        UC Berkeley
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-center w-full justify-center gap-[0.05rem]   pl-0 pr-0">
                                <div className="flex-none bg-white border border-gray-200 rounded-md p-2.5 basis-1/3 h-20 flex flex-row items-center justify-start gap-2.5 shadow-[0_1px_3px_rgba(0,0,0,0.08)] transition-all duration-300 ease-in-out snap-start">
                                    <img
                                        alt="Carnegie Mellon University"
                                        loading="lazy"
                                        width={60}
                                        height={40}
                                        decoding="async"
                                        data-nimg={1}
                                        className="object-contain w-auto max-w-[50px] h-8 max-h-8 flex-shrink-0 max-[768px]:h-8"
                                        src="https://www.google.com/s2/favicons?domain=cmu.edu&sz=128"
                                        style={{}}
                                        data-attempts={3}
                                    />
                                    <p className="text-black text-[0.8rem] font-medium text-left leading-[1.3] m-0 p-0 whitespace-nowrap flex-1">
                                        Carnegie Mellon University
                                    </p>
                                </div>
                                <div className="flex-none bg-white border border-gray-200 rounded-md p-2.5 basis-1/3 h-20 flex flex-row items-center justify-start gap-2.5 shadow-[0_1px_3px_rgba(0,0,0,0.08)] transition-all duration-300 ease-in-out snap-start">
                                    <img
                                        alt="University of Michigan"
                                        loading="lazy"
                                        width={60}
                                        height={40}
                                        decoding="async"
                                        data-nimg={1}
                                        className="object-contain w-auto max-w-[50px] h-8 max-h-8 flex-shrink-0 max-[768px]:h-8"
                                        src="https://www.google.com/s2/favicons?domain=umich.edu&sz=128"
                                        style={{}}
                                        data-attempts={3}
                                    />
                                    <p className="text-black text-[0.8rem] font-medium text-left leading-[1.3] m-0 p-0 whitespace-nowrap flex-1">
                                        University of Michigan
                                    </p>
                                </div>
                                <div className="flex-none bg-white border border-gray-200 rounded-md p-2.5 basis-1/3 h-20 flex flex-row items-center justify-start gap-2.5 shadow-[0_1px_3px_rgba(0,0,0,0.08)] transition-all duration-300 ease-in-out snap-start">
                                    <img
                                        alt="Princeton University"
                                        loading="lazy"
                                        width={60}
                                        height={40}
                                        decoding="async"
                                        data-nimg={1}
                                        className="object-contain w-auto max-w-[50px] h-8 max-h-8 flex-shrink-0 max-[768px]:h-8"
                                        src="https://www.google.com/s2/favicons?domain=princeton.edu&sz=128"
                                        style={{}}
                                        data-attempts={3}
                                    />
                                    <p className="text-black text-[0.8rem] font-medium text-left leading-[1.3] m-0 p-0 whitespace-nowrap flex-1">
                                        Princeton University
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-center w-full justify-center gap-[0.05rem]   pl-0 pr-0">
                                <div className="flex-none bg-white border border-gray-200 rounded-md p-2.5 basis-1/3 h-20 flex flex-row items-center justify-start gap-2.5 shadow-[0_1px_3px_rgba(0,0,0,0.08)] transition-all duration-300 ease-in-out snap-start">
                                    <img
                                        alt="Yale University"
                                        loading="lazy"
                                        width={60}
                                        height={40}
                                        decoding="async"
                                        data-nimg={1}
                                        className="object-contain w-auto max-w-[50px] h-8 max-h-8 flex-shrink-0 max-[768px]:h-8"
                                        src="https://www.google.com/s2/favicons?domain=yale.edu&sz=128"
                                        style={{}}
                                        data-attempts={3}
                                    />
                                    <p className="text-black text-[0.8rem] font-medium text-left leading-[1.3] m-0 p-0 whitespace-nowrap flex-1">
                                        Yale University
                                    </p>
                                </div>
                                <div className="flex-none bg-white border border-gray-200 rounded-md p-2.5 basis-1/3 h-20 flex flex-row items-center justify-start gap-2.5 shadow-[0_1px_3px_rgba(0,0,0,0.08)] transition-all duration-300 ease-in-out snap-start">
                                    <img
                                        alt="Columbia University"
                                        loading="lazy"
                                        width={60}
                                        height={40}
                                        decoding="async"
                                        data-nimg={1}
                                        className="object-contain w-auto max-w-[50px] h-8 max-h-8 flex-shrink-0 max-[768px]:h-8"
                                        src="https://www.google.com/s2/favicons?domain=columbia.edu&sz=128"
                                        style={{}}
                                        data-attempts={3}
                                    />
                                    <p className="text-black text-[0.8rem] font-medium text-left leading-[1.3] m-0 p-0 whitespace-nowrap flex-1">
                                        Columbia University
                                    </p>
                                </div>
                                <div className="flex-none bg-white border border-gray-200 rounded-md p-2.5 basis-1/3 h-20 flex flex-row items-center justify-start gap-2.5 shadow-[0_1px_3px_rgba(0,0,0,0.08)] transition-all duration-300 ease-in-out snap-start">
                                    <img
                                        alt="Cornell University"
                                        loading="lazy"
                                        width={60}
                                        height={40}
                                        decoding="async"
                                        data-nimg={1}
                                        className="object-contain w-auto max-w-[50px] h-8 max-h-8 flex-shrink-0 max-[768px]:h-8"
                                        src="https://www.google.com/s2/favicons?domain=cornell.edu&sz=128"
                                        style={{}}
                                        data-attempts={3}
                                    />
                                    <p className="text-black text-[0.8rem] font-medium text-left leading-[1.3] m-0 p-0 whitespace-nowrap flex-1">
                                        Cornell University
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-center w-full justify-center gap-[0.05rem]   pl-0 pr-0">
                                <div className="flex-none bg-white border border-gray-200 rounded-md p-2.5 basis-1/3 h-20 flex flex-row items-center justify-start gap-2.5 shadow-[0_1px_3px_rgba(0,0,0,0.08)] transition-all duration-300 ease-in-out snap-start">
                                    <img
                                        alt="University of Pennsylvania"
                                        loading="lazy"
                                        width={60}
                                        height={40}
                                        decoding="async"
                                        data-nimg={1}
                                        className="object-contain w-auto max-w-[50px] h-8 max-h-8 flex-shrink-0 max-[768px]:h-8"
                                        src="https://www.google.com/s2/favicons?domain=upenn.edu&sz=128"
                                        style={{}}
                                        data-attempts={3}
                                    />
                                    <p className="text-black text-[0.8rem] font-medium text-left leading-[1.3] m-0 p-0 whitespace-nowrap flex-1">
                                        University of Pennsylvania
                                    </p>
                                </div>
                                <div className="flex-none bg-white border border-gray-200 rounded-md p-2.5 basis-1/3 h-20 flex flex-row items-center justify-start gap-2.5 shadow-[0_1px_3px_rgba(0,0,0,0.08)] transition-all duration-300 ease-in-out snap-start">
                                    <img
                                        alt="Duke University"
                                        loading="lazy"
                                        width={60}
                                        height={40}
                                        decoding="async"
                                        data-nimg={1}
                                        className="object-contain w-auto max-w-[50px] h-8 max-h-8 flex-shrink-0 max-[768px]:h-8"
                                        src="https://logo.clearbit.com/duke.edu"
                                        style={{ color: "transparent" }}
                                    />
                                    <p className="text-black text-[0.8rem] font-medium text-left leading-[1.3] m-0 p-0 whitespace-nowrap flex-1">
                                        Duke University
                                    </p>
                                </div>
                                <div className="flex-none bg-white border border-gray-200 rounded-md p-2.5 basis-1/3 h-20 flex flex-row items-center justify-start gap-2.5 shadow-[0_1px_3px_rgba(0,0,0,0.08)] transition-all duration-300 ease-in-out snap-start">
                                    <img
                                        alt="Northwestern University"
                                        loading="lazy"
                                        width={60}
                                        height={40}
                                        decoding="async"
                                        data-nimg={1}
                                        className="object-contain w-auto max-w-[50px] h-8 max-h-8 flex-shrink-0 max-[768px]:h-8"
                                        src="https://logo.clearbit.com/northwestern.edu"
                                        style={{ color: "transparent" }}
                                    />
                                    <p className="text-black text-[0.8rem] font-medium text-left leading-[1.3] m-0 p-0 whitespace-nowrap flex-1">
                                        Northwestern University
                                    </p>
                                </div>
                            </div>

                        </div>
                    </div>

                </div>

                <TheProblem />
            </div>
            <Toastboxes />


            <BookNow />
        </>
    )
}

export default HomePage