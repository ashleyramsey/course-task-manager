import axios from "axios";

const API = "http://localhost:8000";

// Sends user credentials to the backend and returns a JWT on success
export const loginUser = async (username, password) => {
    // FastAPI OAuth2 login expects form-encoded data instead of JSON
    const formData = new URLSearchParams();
    formData.append("username", username);
    formData.append("password", password);

    return await axios.post(`${API}/login`, formData, {
        headers: {
            "Content-Type": "application/x-www-form-urlencoded"
        }
    });
};

// Creates a new user account
export const registerUser = async (username, password) => {
    return await axios.post(`${API}/register`, {
        username,
        password
    });
};