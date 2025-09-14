import { useState } from "react";

export default function useFetch(): [ any, typeof localFetch ] {

    const [ response, setResponse ] = useState();

    async function localFetch(url: string, params = {}) {
        try {
            const response = await makeRequest(url, params);
            const json = await response.json();
            setResponse({ error: false, ...json });
        } catch {
            // @ts-ignore
            setResponse({ error: true });
        }

    }

    return [ response, localFetch ];
}

async function makeRequest(url: string, params: any) {
    const _url = new URL(url);
    _url.search = new URLSearchParams(params).toString();
    const response = await fetch(_url);

    return response;
}
