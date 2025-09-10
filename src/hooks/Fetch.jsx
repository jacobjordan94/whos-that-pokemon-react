import { useState } from "react";

export default function useFetch() {

    const [ response, setResponse ] = useState();

    async function localFetch(url, params) {
        try {
            const response = await makeRequest(url, params);
            const json = response.json();
            setResponse(json);
        } catch {
            setResponse({ error: true });
        }

    }

    return [ response, localFetch ];
}

async function makeRequest(url, params) {
    const _url = new URL(url);
    _url.search = new URLSearchParams(params).toString();
    const response = await fetch(_url);

    return response;
}
