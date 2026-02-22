'use client'
import React from 'react'
import styles from '../css/navbar.module.css'
import { usePathname, useRouter } from 'next/navigation'
import Link from 'next/link'
import Button from './Button'

const Navbar = () => {
    const pathname = usePathname()
    const router = useRouter()
    return (
        <div className="sticky top-0 z-50">
            <nav
                className={styles.navContainer}
                style={{ backdropFilter: "blur(120px)" }}
            >
                <div className={styles.navInner}>
                    <div className={styles.navLeft}>
                        <Link className={styles.navLogoText} href="/">
                            FLASHFIRE
                        </Link>
                    </div>
                    <ul className={styles.navLinks}>
                        <li className={styles.navLinkItem}>
                            <Link className={styles.navLinkText} href="/">
                                Home
                            </Link>
                        </li>
                        <li className={styles.navLinkItem}>
                            <Link className={styles.navLinkText} href="/features">
                                Features
                            </Link>
                        </li>
                        <li className={styles.navLinkItem}>
                            <Link
                                className={styles.navLinkText}
                                href="/how-it-works"
                            >
                                How It Works
                            </Link>
                        </li>
                        <li className={styles.navLinkItem}>
                            <Link
                                className={styles.navLinkText}
                                href="/testimonials"
                            >
                                Testimonials
                            </Link>
                        </li>
                        <li className={styles.navLinkItem}>
                            <Link className={styles.navLinkText} href="/pricing">
                                Pricing
                            </Link>
                        </li>
                        <li className={styles.navLinkItem}>
                            <Link
                                href="/blogs"
                                className={styles.navLinkText}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                Blog
                            </Link>
                        </li>
                        <li className={styles.navLinkItem}>
                            <Link
                                href="/employers"
                                className={styles.navLinkText}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                Employers
                            </Link>
                        </li>
                    </ul>
                    <div className={styles.navRight}>
                        <button className={styles.navPrimaryButton}>
                            Talk to an Expert →
                        </button>
                    </div>
                    <button
                        className={styles.navMenuIcon}
                        aria-label="Toggle menu"
                    >
                        <div className={styles.iconHamburger} />
                    </button>
                </div>
            </nav>

            {
                ((pathname !== '/testimonials') && (pathname !== '/blogs')) &&

                <div className="w-full bg-[#f5f5f0] border-t border-[rgba(241,241,241,0.2)] py-0.5 px-4 flex items-center justify-center max-[900px]:py-0.5 max-[900px]:px-3 font-['Space_Grotesk',sans-serif]">
                    <div className="flex items-center justify-center gap-2 flex-wrap max-w-[1400px] w-full max-[900px]:gap-1.5 max-[600px]:flex-col max-[600px]:gap-2">
                        <div className="flex items-center gap-2 max-[600px]:hidden">
                            <span className="text-[#ff4c00] text-[1rem] font-bold leading-none max-[900px]:text-sm max-[600px]:text-[0.7rem]">
                                ✱
                            </span>
                            <span className="font-bold text-[1.1rem] text-black tracking-[0.02em] uppercase max-[900px]:text-[0.85rem] max-[600px]:text-[0.75rem] whitespace-nowrap">
                                Hurry up only 4 slots remaining
                            </span>
                            <span className="text-[#ff4c00] text-[1rem] font-bold leading-none max-[900px]:text-sm max-[600px]:text-[0.7rem]">
                                ✱
                            </span>
                        </div>
                        <div className="hidden max-[600px]:flex items-center justify-center gap-1.5 w-full">
                            <span className="text-[#ff4c00] text-[0.7rem] font-bold leading-none">
                                ✱
                            </span>
                            <span className="font-bold text-[0.75rem] text-black tracking-[0.02em] uppercase whitespace-nowrap">
                                Hurry up only 4 slots remaining
                            </span>
                            <span className="text-[#ff4c00] text-[0.7rem] font-bold leading-none">
                                ✱
                            </span>
                        </div>
                        <div className="flex gap-1 items-center max-[600px]:gap-0.5">
                            <div className="bg-white border border-black rounded-[0.3rem] py-0.5 px-1.5 min-w-[42px] text-center shadow-[0_1px_3px_rgba(255,76,0,0.2),0_3px_1px_#ff4c00] max-[900px]:min-w-[38px] max-[900px]:py-0.5 max-[900px]:px-1.5 max-[600px]:min-w-[35px] max-[600px]:py-0.5 max-[600px]:px-1">
                                <div className="font-extrabold text-[0.9rem] text-black leading-[1.1] mb-[0.05rem] max-[900px]:text-[0.85rem] max-[600px]:text-xs">
                                    12
                                </div>
                                <div className="text-[0.55rem] text-black font-medium uppercase tracking-[0.02em] max-[900px]:text-[0.5rem] max-[600px]:text-[0.45rem]">
                                    Days
                                </div>
                            </div>
                            <div className="bg-white border border-black rounded-[0.3rem] py-0.5 px-1.5 min-w-[42px] text-center shadow-[0_1px_3px_rgba(255,76,0,0.2),0_3px_1px_#ff4c00] max-[900px]:min-w-[38px] max-[900px]:py-0.5 max-[900px]:px-1.5 max-[600px]:min-w-[35px] max-[600px]:py-0.5 max-[600px]:px-1">
                                <div className="font-extrabold text-[0.9rem] text-black leading-[1.1] mb-[0.05rem] max-[900px]:text-[0.85rem] max-[600px]:text-xs">
                                    07
                                </div>
                                <div className="text-[0.55rem] text-black font-medium uppercase tracking-[0.02em] max-[900px]:text-[0.5rem] max-[600px]:text-[0.45rem]">
                                    Hrs
                                </div>
                            </div>
                            <div className="bg-white border border-black rounded-[0.3rem] py-0.5 px-1.5 min-w-[42px] text-center shadow-[0_1px_3px_rgba(255,76,0,0.2),0_3px_1px_#ff4c00] max-[900px]:min-w-[38px] max-[900px]:py-0.5 max-[900px]:px-1.5 max-[600px]:min-w-[35px] max-[600px]:py-0.5 max-[600px]:px-1">
                                <div className="font-extrabold text-[0.9rem] text-black leading-[1.1] mb-[0.05rem] max-[900px]:text-[0.85rem] max-[600px]:text-xs">
                                    44
                                </div>
                                <div className="text-[0.55rem] text-black font-medium uppercase tracking-[0.02em] max-[900px]:text-[0.5rem] max-[600px]:text-[0.45rem]">
                                    Mins
                                </div>
                            </div>
                            <div className="bg-white border border-black rounded-[0.3rem] py-0.5 px-1.5 min-w-[42px] text-center shadow-[0_1px_3px_rgba(255,76,0,0.2),0_3px_1px_#ff4c00] max-[900px]:min-w-[38px] max-[900px]:py-0.5 max-[900px]:px-1.5 max-[600px]:min-w-[35px] max-[600px]:py-0.5 max-[600px]:px-1">
                                <div className="font-extrabold text-[0.9rem] text-black leading-[1.1] mb-[0.05rem] max-[900px]:text-[0.85rem] max-[600px]:text-xs">
                                    42
                                </div>
                                <div className="text-[0.55rem] text-black font-medium uppercase tracking-[0.02em] max-[900px]:text-[0.5rem] max-[600px]:text-[0.45rem]">
                                    Secs
                                </div>
                            </div>
                            <Button className='rounded-lg bg-[#ff4c00]   text-white font-semibold py-1.5 px-4 sm:px-5 border-b-4 border-b-black hover:bg-white hover:text-black hover:border-b-[#ff4c00] transition-all shadow-lg hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 text-sm sm:text-base ml-3 max-[500px]:ml-2 cursor-pointer' text='Book Now' />
                            {/* <button onClick={() => {
                                const { pathname, search, hash } = window.location;
                                const body = document.querySelector('body');
                                if (!body) return
                                body.style.overflow = 'hidden';

                                // if (!pathname.startsWith("/")) {
                                window.history.pushState(
                                    null,
                                    "",
                                    `/book-now`
                                );
                                // }
                            }
                            } className="rounded-lg bg-[#ff4c00]   text-white font-semibold py-1.5 px-4 sm:px-5 border-b-4 border-b-black hover:bg-white hover:text-black hover:border-b-[#ff4c00] transition-all shadow-lg hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 text-sm sm:text-base ml-3 max-[500px]:ml-2 cursor-pointer">
                                Book Now
                            </button> */}
                        </div>
                    </div>
                </div>
            }
        </div>

    )
}

export default Navbar