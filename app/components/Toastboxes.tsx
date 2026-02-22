'use client'

import React, {
    Fragment,
    useEffect,
    useMemo,
    useState,
} from "react";

/* ---------------------------------- TYPES --------------------------------- */

type City = [city: string, state: string, lat: number, lng: number];

type NotificationData = {
    name: string;
    location: string;
    action: string;
    product: string;
    time: string;
    mapImg: string;
};

type SocialProofProps = {
    isBookingFlow?: boolean;
    isAnyModalOpen?: boolean;
};

/* ---------------------------------- DATA ---------------------------------- */

const CITIES: City[] = [
    ["New York", "NY", 40.7128, -74.006],
    ["Los Angeles", "CA", 34.0522, -118.2437],
    ["Chicago", "IL", 41.8781, -87.6298],
    ["Houston", "TX", 29.7604, -95.3698],
    ["Phoenix", "AZ", 33.4484, -112.074],
    ["San Diego", "CA", 32.7157, -117.1611],
    ["San Jose", "CA", 37.3382, -121.8863],
    ["Austin", "TX", 30.2672, -97.7431],
    ["Seattle", "WA", 47.6062, -122.3321],
    ["Miami", "FL", 25.7617, -80.1918],
];

const NAMES: string[] = [
    "Aarav",
    "Vivaan",
    "Aditya",
    "Saanvi",
    "Ishaan",
    "Diya",
    "James",
    "Ava",
    "Ethan",
    "Isabella",
    "Liam",
    "Sarah",
    "Arjun",
    "Priya",
    "Rahul",
    "Neha",
];

const ACTIONS: string[] = ["just bought"];

const PRODUCTS: string[] = [
    "Flashfire's Ignite Plan",
    "Flashfire's Professional Plan",
    "Flashfire's Executive Plan",
];

/* ------------------------------ UTIL FUNCTION ------------------------------ */

function generateNotification(): NotificationData {
    const [city, , lat, lng] =
        CITIES[Math.floor(Math.random() * CITIES.length)];

    return {
        name: NAMES[Math.floor(Math.random() * NAMES.length)],
        location: `${city}, USA`,
        action: ACTIONS[0],
        product: PRODUCTS[Math.floor(Math.random() * PRODUCTS.length)],
        time: `about ${Math.floor(Math.random() * 59) + 1} minutes ago`,
        mapImg: `https://maps.locationiq.com/v3/staticmap?key=pk.9d0f80f1c9d0d19a47fe25a8d51c5f49&center=${lat},${lng}&zoom=12&size=300x200&format=png&maptype=streets&markers=icon:small-red-cutout|${lat},${lng}`,
    };
}

/* -------------------------------- COMPONENT -------------------------------- */

export default function SocialProof({
    isBookingFlow = false,
    isAnyModalOpen = false,
}: SocialProofProps) {
    const [showPurchase, setShowPurchase] = useState<boolean>(false);
    const [showOptimizer, setShowOptimizer] = useState<boolean>(false);
    const [showOnlineUsers, setShowOnlineUsers] = useState<boolean>(false);

    const [notification, setNotification] =
        useState<NotificationData | null>(null);

    const [onlineUsers, setOnlineUsers] = useState<number | null>(null);
    const [mounted, setMounted] = useState<boolean>(false);
    const [isMobile, setIsMobile] = useState<boolean>(false);
    const [hasOverlay, setHasOverlay] = useState<boolean>(false);

    /* --------------------------- SCREEN SIZE CHECK --------------------------- */

    useEffect(() => {
        const update = () => setIsMobile(window.innerWidth < 1024);
        update();

        window.addEventListener("resize", update);
        window.addEventListener("orientationchange", update);

        return () => {
            window.removeEventListener("resize", update);
            window.removeEventListener("orientationchange", update);
        };
    }, []);

    /* ------------------------- OVERLAY / MODAL DETECTION ---------------------- */

    useEffect(() => {
        if (!isMobile) {
            setHasOverlay(false);
            return;
        }

        const detectOverlay = () => {
            let found = false;

            document.querySelectorAll<HTMLDivElement>("div").forEach((el) => {
                const style = window.getComputedStyle(el);
                const zIndex = parseInt(style.zIndex || "0", 10);

                if (
                    style.position === "fixed" &&
                    zIndex >= 50 &&
                    style.display !== "none" &&
                    style.visibility !== "hidden" &&
                    parseFloat(style.opacity || "1") > 0 &&
                    style.backgroundColor.includes("rgba(0, 0, 0")
                ) {
                    found = true;
                }
            });

            setHasOverlay(found);
        };

        detectOverlay();
        const interval = window.setInterval(detectOverlay, 200);

        return () => clearInterval(interval);
    }, [isMobile]);

    /* ------------------------- GLOBAL BLOCK CONDITION ------------------------- */

    const blocked = useMemo<boolean>(
        () => isBookingFlow || isAnyModalOpen || (isMobile && hasOverlay),
        [isBookingFlow, isAnyModalOpen, isMobile, hasOverlay]
    );

    /* ------------------------------ INITIAL LOAD ------------------------------ */

    useEffect(() => {
        setMounted(true);
        setNotification(generateNotification());
        setOnlineUsers(300 + Math.floor(Math.random() * 300));
    }, []);

    /* -------------------------- HIDE WHEN BLOCKED ----------------------------- */

    useEffect(() => {
        if (blocked) {
            setShowPurchase(false);
            setShowOptimizer(false);
            setShowOnlineUsers(false);
        }
    }, [blocked]);

    /* -------------------------- NOTIFICATION LOOP ----------------------------- */

    useEffect(() => {
        if (blocked) return;

        let timeouts: number[] = [];

        const cycle = () => {
            if (blocked) return;

            setNotification(generateNotification());
            setShowPurchase(true);
            timeouts.push(
                window.setTimeout(() => setShowPurchase(false), 3000)
            );

            timeouts.push(
                window.setTimeout(() => {
                    if (!blocked) {
                        setShowOptimizer(true);
                        timeouts.push(
                            window.setTimeout(() => setShowOptimizer(false), 3000)
                        );
                    }
                }, 11000)
            );

            timeouts.push(
                window.setTimeout(() => {
                    if (!blocked) {
                        setOnlineUsers(100 + Math.floor(Math.random() * 150));
                        setShowOnlineUsers(true);
                        timeouts.push(
                            window.setTimeout(() => setShowOnlineUsers(false), 3000)
                        );
                    }
                }, 22000)
            );
        };

        cycle();
        const interval = window.setInterval(cycle, 33000);

        return () => {
            clearInterval(interval);
            timeouts.forEach(clearTimeout);
        };
    }, [blocked]);

    /* -------------------------------- RENDER -------------------------------- */

    if (!mounted || !notification || onlineUsers === null) return null;

    return (
        <Fragment>
            {/* PURCHASE */}
            <div
                className={`fixed bottom-6 left-6 bg-white shadow-lg border rounded-lg p-3 w-80 flex gap-3 transition-all duration-500 ${showPurchase
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-10 pointer-events-none"
                    }`}
                style={{ zIndex: 9999 }}
            >
                <img
                    src={notification.mapImg}
                    alt="map"
                    className="w-14 h-14 rounded-md object-cover"
                    onError={(e) => {
                        (e.currentTarget as HTMLImageElement).src =
                            "https://via.placeholder.com/56";
                    }}
                />
                <div className="text-sm">
                    <div className="font-medium">
                        {notification.name} from {notification.location}
                    </div>
                    <div className="text-gray-700">
                        {notification.action}{" "}
                        <span className="font-semibold">
                            {notification.product}
                        </span>
                    </div>
                    <div className="text-xs text-gray-500">
                        {notification.time}
                    </div>
                </div>
            </div>

            {/* OPTIMIZER */}
            <div
                className={`fixed bottom-6 left-6 bg-white shadow-lg border rounded-lg p-4 w-80 flex gap-3 transition-all duration-500 ${showOptimizer
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-10 pointer-events-none"
                    }`}
                style={{ zIndex: 9998 }}
            >
                <div className="bg-yellow-100 text-yellow-600 p-2 rounded-full">
                    💡
                </div>
                <div className="text-sm">
                    <div className="font-medium">Try our AI Optimizer</div>
                    <div className="text-gray-500">
                        Boost your resume instantly — free
                    </div>
                </div>
            </div>

            {/* ONLINE USERS */}
            <div
                className={`fixed bottom-6 left-6 bg-white shadow-lg border rounded-lg p-4 w-80 flex gap-3 transition-all duration-500 ${showOnlineUsers
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-10 pointer-events-none"
                    }`}
                style={{ zIndex: 9997 }}
            >
                <img
                    src="/images/profile.png"
                    alt="visitor"
                    className="w-6 h-6 rounded-full"
                />
                <div className="text-sm">
                    <div className="font-medium">
                        {onlineUsers} users online
                    </div>
                    <div className="text-gray-500">
                        exploring FlashFireJobs right now
                    </div>
                </div>
            </div>
        </Fragment>
    );
}







// import React from 'react'

// const Toastboxes = () => {
//     return (
//         <>
//             <div
//                 className="fixed bottom-6 left-6 bg-white shadow-lg border border-gray-200 rounded-lg p-3 w-80 flex items-center gap-3 transition-all duration-500 translate-y-0 opacity-100"
//                 style={{ zIndex: 9999 }}
//             >
//                 <img
//                     alt="Location"
//                     className="w-14 h-14 rounded-md object-cover"
//                     src="https://maps.locationiq.com/v3/staticmap?key=pk.9d0f80f1c9d0d19a47fe25a8d51c5f49&center=36.0726,-79.792&zoom=12&size=300x200&format=png&maptype=streets&markers=icon:small-red-cutout|36.0726,-79.792"
//                 />
//                 <div className="flex flex-col text-sm">
//                     <span className="font-medium text-black">
//                         Alexander from Greensboro, USA
//                     </span>
//                     <span className="text-gray-700">
//                         just bought{" "}
//                         <span className="text-gray-500 font-semibold">
//                             Flashfire's Professional Plan
//                         </span>
//                     </span>
//                     <span className="text-gray-500 text-xs">about 39 minutes ago</span>
//                 </div>
//             </div>

//         </>
//     )
// }

// export default Toastboxes