import { useState } from 'react';

export function useCounter(initialValue = 0) {
    const [count, setCount] = useState(initialValue);
    const sum = () => setCount(v => v + 1);
    const reset = () => setCount(initialValue);

    return { count, setCount, sum, reset };
}