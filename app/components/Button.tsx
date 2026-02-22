'use client'
import { usePathname, useRouter } from 'next/navigation'
import React, { MouseEvent, useEffect, useRef, useState } from 'react'

const Button = ({ className, text }: { className: string, text: string }) => {
    const router = useRouter()
    const pathname = usePathname()
    const [bodyoverflow, setBodyoverflow] = useState(false);
    const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const handleModalevent = () => {
        const utmSource = localStorage.getItem("utm_source") || "WEBSITE";
        const utmMedium =
            localStorage.getItem("utm_medium") || "Navigation_Banner";
        console.log('shiv');


        // GTagUTM({
        //   eventName: "calendly_modal_open",
        //   label: "Book_Now_Banner_Button",
        //   utmParams: {
        //     utm_source: utmSource,
        //     utm_medium: utmMedium,
        //     utm_campaign:
        //       localStorage.getItem("utm_campaign") || "Website",
        //   },
        // });

        // trackButtonClick("Book Now", "navigation_banner", "cta", {
        //   button_location: "banner",
        //   navigation_type: "banner_cta",
        // });

        const pathname =
            (window.location.pathname).split("?")[0];

        const featurePages = [
            "/features",
            "/en-ca/features",
            "/how-it-works",
            "/en-ca/how-it-works",
            "/pricing",
            "/en-ca/pricing",
            "/feature",
            "/en-ca/feature",
        ];

        const isFeaturePage = featurePages.includes(pathname);
        const isBookNowPage =
            pathname === "/book-now" || pathname === "/en-ca/book-now";

        const preserveScroll = () => {
            const scrollY = window.scrollY;

            requestAnimationFrame(() => {
                window.scrollTo({ top: scrollY, behavior: "instant" });
                requestAnimationFrame(() => {
                    window.scrollTo({ top: scrollY, behavior: "instant" });
                    setTimeout(() => {
                        window.scrollTo({ top: scrollY, behavior: "instant" });
                    }, 50);
                });
            });
        };

        if (isFeaturePage) {
            sessionStorage.setItem(
                "previousPageBeforeBookNow",
                pathname
            );
            sessionStorage.setItem(
                "preserveScrollPosition",
                window.scrollY.toString()
            );

            const targetPath = pathname.startsWith("/en-ca")
                ? "/en-ca/book-now"
                : "/book-now";

            window.history.pushState({}, "", targetPath);
            window.dispatchEvent(new CustomEvent("showCalendlyModal"));
            router.replace(targetPath);

            preserveScroll();
            return;
        }

        if (isBookNowPage) {
            window.dispatchEvent(new CustomEvent("showCalendlyModal"));
            preserveScroll();
            return;
        }

        sessionStorage.setItem(
            "preserveScrollPosition",
            window.scrollY.toString()
        );

        const targetPath = "/book-now";

        window.dispatchEvent(new CustomEvent("showCalendlyModal"));
        window.history.pushState({}, "", targetPath);
        // router.push(targetPath);

        preserveScroll();
    }
    const handleClick = (e: MouseEvent) => {
        e?.preventDefault();
        e?.stopPropagation();
        handleModalevent()
        setBodyoverflow(true);

    };

    useEffect(() => {
        if (pathname === "/book-now") {
            // router.push('/')
            // console.log('shia');
            timeoutRef.current = setTimeout(() => {

                handleModalevent()
            }, 60);
        }
        return () => {
            if (timeoutRef.current !== null) {
                clearTimeout(timeoutRef.current);
            }
        };
    }, [])


    useEffect(() => {
        if (bodyoverflow) {
            document.body.style.overflow = 'hidden';
        }
        setBodyoverflow(false)
    }, [bodyoverflow])


    return (
        <button onClick={handleClick} className={className}>{text}</button>
    )
}

export default Button