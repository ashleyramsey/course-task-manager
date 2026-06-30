import { useState } from "react";

// Custom hook to manage password visibility toggle for input fields
// Returns visibility state, toggle function, and input type ("password" or "text")
export function usePasswordToggle(initialState = false) {
    const [isVisible, setIsVisible] = useState(initialState);

    const toggleVisibility = () => {
        setIsVisible(prev => !prev);
    };

    const inputType = isVisible ? "text" : "password";

    return {
        isVisible,
        toggleVisibility,
        inputType
    };
}