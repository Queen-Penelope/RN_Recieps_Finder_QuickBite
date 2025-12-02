import { useState, useEffect } from "react";

export function useDebounce(value, delay){
    const [useDebounce, setUseDebounce] = useState(value);
    
    useEffect(() => {
        const handler = setTimeout(() => setUseDebounce(value), delay);
        return () => clearTimeout(handler);
    },[value, delay]);
    return useDebounce;
}