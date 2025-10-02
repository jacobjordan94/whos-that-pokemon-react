import { useEffect, useRef, useState } from "react";

type FetchState<T> = {
    data: T | null;
    loading: boolean;
    error: Error | null;
};

type UseFetchReturn<T> = FetchState<T> & {
    refetch: () => Promise<void>;
};

export default function useFetch<T>(
    url: string | null,
    params?: { [key: string]: any }
): UseFetchReturn<T> {
    const [state, setState] = useState<FetchState<T>>({
        data: null,
        loading: false,
        error: null,
    });

    const abortControllerRef = useRef<AbortController | null>(null);
    const paramsRef = useRef(params);

    // Update params ref when params change
    useEffect(() => {
        paramsRef.current = params;
    }, [params]);

    async function localFetch() {
        if (!url) return;

        // Cancel any pending request
        if (abortControllerRef.current) {
            abortControllerRef.current.abort();
        }

        const abortController = new AbortController();
        abortControllerRef.current = abortController;

        setState(prev => ({ ...prev, loading: true, error: null }));

        try {
            const response = await makeRequest(url, paramsRef.current, abortController.signal);

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const json = await response.json();

            if (!abortController.signal.aborted) {
                setState({ data: json as T, loading: false, error: null });
            }
        } catch (error) {
            if (!abortController.signal.aborted) {
                setState({
                    data: null,
                    loading: false,
                    error: error instanceof Error ? error : new Error('Unknown error'),
                });
            }
        }
    }

    useEffect(() => {
        localFetch();

        return () => {
            // Cleanup: abort any pending request
            if (abortControllerRef.current) {
                abortControllerRef.current.abort();
            }
        };
    }, [url]);

    return { ...state, refetch: localFetch };
}

async function makeRequest(
    url: string,
    params?: { [key: string]: any },
    signal?: AbortSignal
): Promise<Response> {
    const _url = new URL(url);

    if (params) {
        _url.search = new URLSearchParams(params).toString();
    }

    const response = await fetch(_url, { signal });
    return response;
}
