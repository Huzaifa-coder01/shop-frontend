import { useState, useCallback, useEffect, useRef } from 'react';
import { useDebouncedCallback } from 'src/hooks/use-debounce';

export function useDebouncedInput(initialValue = '', onDebouncedChange, delay = 500) {
    const [displayValue, setDisplayValue] = useState(initialValue);
    const [debouncedValue, setDebouncedValue] = useState(initialValue);
    const isInitialMount = useRef(true);

    const debouncedUpdate = useDebouncedCallback(
        (value) => {
            setDebouncedValue(value);
            if (onDebouncedChange) {
                onDebouncedChange(value);
            }
        },
        delay,
        []
    );

    const handleChange = useCallback(
        (event) => {
            const value = event.target.value;
            setDisplayValue(value);
            debouncedUpdate(value);
        },
        [debouncedUpdate]
    );

    const reset = useCallback(() => {
        setDisplayValue(initialValue);
        setDebouncedValue(initialValue);
        debouncedUpdate.cancel();
    }, [initialValue, debouncedUpdate]);

    useEffect(() => {
        if (isInitialMount.current) {
            isInitialMount.current = false;
            return;
        }

        if (initialValue !== displayValue) {
            setDisplayValue(initialValue);
            setDebouncedValue(initialValue);
        }
    }, [initialValue]);

    useEffect(() => {
        return () => {
            debouncedUpdate.cancel();
        };
    }, [debouncedUpdate]);

    return {
        displayValue,
        debouncedValue,
        handleChange,
        reset,
        setDisplayValue,
    };
}