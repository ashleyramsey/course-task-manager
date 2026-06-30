// Validates username input
// Rules: no spaces, only letters, numbers, and underscores
export const validateUsername = (username) => {
    if (username.includes(" ")) {
        return "Username must not contain spaces";
    }

    const validChars = /^[a-zA-Z0-9_]+$/;
    if (!validChars.test(username)) {
        return "Username can only contain letters, numbers, or underscores";
    }

    return null;
};

// Validates password strength
// Rules: min 8 chars, must include number, letter, and uppercase letter
export const validatePassword = (password) => {
    if (password.length < 8) {
        return "Password must be at least 8 characters";
    }
    if (!/[0-9]/.test(password)) {
        return "Password must contain at least one number";
    }
    if (!/[a-zA-Z]/.test(password)) {
        return "Password must contain at least one letter";
    }
    if (!/[A-Z]/.test(password)) {
        return "Password must contain at least one uppercase letter";
    }

    return null;
};