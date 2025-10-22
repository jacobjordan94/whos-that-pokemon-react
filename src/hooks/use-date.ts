import { useEffect, useState } from "react";

/**
 * Hook that returns current date/time and updates at specified interval
 * @param intervalMs Update interval in milliseconds (default: 1000ms)
 * @returns Current Date object that updates on interval
 */
export default function useDate(intervalMs = 1000) {
    const [date, setDate] = useState<Date>(new Date());

    useEffect(() => {
        // Sync to exact interval boundary for cleaner updates
        const now = Date.now();
        const delay = intervalMs - (now % intervalMs);

        let interval: NodeJS.Timeout;

        const timeout = setTimeout(() => {
            setDate(new Date());

            interval = setInterval(() => {
                // Only update if document is visible to save resources
                if (document.visibilityState === 'visible') {
                    setDate(new Date());
                }
            }, intervalMs);
        }, delay);

        // Handle visibility changes - update immediately when tab becomes visible
        const handleVisibilityChange = () => {
            if (document.visibilityState === 'visible') {
                setDate(new Date());
            }
        };

        document.addEventListener('visibilitychange', handleVisibilityChange);

        return () => {
            clearTimeout(timeout);
            if (interval) clearInterval(interval);
            document.removeEventListener('visibilitychange', handleVisibilityChange);
        };
    }, [intervalMs]);

    return date;
}