// Formats API error responses into a user-friendly string
// Handles FastAPI-style errors (string, array of validation errors, or missing response)
export const formatError = (err) => {
    const data = err.response?.data;

    if (!data) return "Request failed";

    // FastAPI validation errors: [{ msg: "..."}]
    if (Array.isArray(data.detail)) {
        return data.detail.map((d) => d.msg).join(", ");
    }

    if (typeof data.detail === "string") {
        return data.detail;
    }

    return "Something went wrong";
};