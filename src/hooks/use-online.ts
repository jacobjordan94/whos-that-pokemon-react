import { useState, useEffect } from 'react';
const DEV = import.meta.env.DEV;

/**
 * Hook to detect online/offline status
 * @returns boolean indicating if the user is online
 */
function useOnline(): boolean {
    const [isOnline, setIsOnline] = useState<boolean>(
        typeof navigator !== 'undefined' ? navigator.onLine : true
    );

    useEffect(() => {
        // Update state with current navigator.onLine status on mount
        setIsOnline(navigator.onLine);

        const handleOnline = () => setIsOnline(true);
        const handleOffline = () => setIsOnline(false);

        // Poll navigator.onLine in addition to event listeners
        // This is necessary because DevTools throttling (firefox) doesn't always fire events
        let interval: NodeJS.Timeout | undefined;
        if(DEV) {
            interval = setInterval(() => {
                const currentStatus = navigator.onLine;
                setIsOnline(prev => currentStatus !== prev ? currentStatus : prev);
            }, 1000);
        }

        window.addEventListener('online', handleOnline);
        window.addEventListener('offline', handleOffline);

        return () => {
            (DEV && interval) && clearInterval(interval);
            window.removeEventListener('online', handleOnline);
            window.removeEventListener('offline', handleOffline);
        };
    }, []);

    return isOnline;
}

export default useOnline;