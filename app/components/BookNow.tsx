'use client'
import React, { useEffect, useState } from 'react'

const BookNow = () => {
    const [open, setOpen] = useState(false);
    const [bodyoverflow, setBodyoverflow] = useState(false);
    const handleModal = () => {
        console.log(open);

        setOpen(!open);
        // setBodyoverflow(true);
    };

    const handleOpen = () => {
        setBodyoverflow(true);
    }
    useEffect(() => {


        window.addEventListener("showCalendlyModal", handleModal);

        return () => {
            window.removeEventListener("showCalendlyModal", handleModal);
        };
    }, []);


    useEffect(() => {
        if (bodyoverflow) {
            document.body.style.overflow = 'unset';
        }
        setBodyoverflow(false)
    }, [bodyoverflow])


    return (
        <>
            {open &&
                <div className="fixed inset-0 z-100 flex items-center justify-center bg-black/60">
                    <div className="relative bg-white max-w-md w-full mx-4 rounded-2xl shadow-2xl overflow-hidden">
                        <button onClick={() => {
                            handleModal()
                            handleOpen()
                        }} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition p-1 z-10">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width={24}
                                height={24}
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth={2}
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="lucide lucide-x w-5 h-5"
                                aria-hidden="true"
                            >
                                <path d="M18 6 6 18" />
                                <path d="m6 6 12 12" />
                            </svg>
                        </button>
                        <div className="p-6 text-center">
                            <div className="flex justify-center mb-4">
                                <div className="p-3 bg-orange-100 rounded-full">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width={24}
                                        height={24}
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth={2}
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        className="lucide lucide-map-pin w-8 h-8 text-orange-600"
                                        aria-hidden="true"
                                    >
                                        <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                                        <circle cx={12} cy={10} r={3} />
                                    </svg>
                                </div>
                            </div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-3">
                                Our services are currently limited to the USA.
                            </h3>
                            <p className="text-gray-600 text-sm leading-relaxed mb-6">
                                We are working hard to expand access worldwide. Stay tuned for updates
                                on our global availability!
                            </p>
                            <div className="bg-orange-50 border border-orange-200 rounded-lg p-3 mb-6">
                                <p className="text-orange-800 text-sm font-medium">
                                    Coming soon to India!
                                </p>
                            </div>
                            <p className="mt-6 text-xs text-gray-500 border-t border-gray-100 pt-4">
                                For questions about our expansion, please contact our support team.
                            </p>
                        </div>
                    </div>
                </div>
            }
        </>
    )
}

export default BookNow