// Course and assignment API service layer
// Handles all authenticated requests to the backend
import axios from "axios";

const BASE_URL = "http://127.0.0.1:8000";

// Helper to attach JWT authorization header to API requests
const authHeader = (token) => ({
    headers: {
        Authorization: `Bearer ${token}`
    }
});

export const fetchCourse = async (courseID, token) => {
    return await axios.get(
        `${BASE_URL}/courses/${courseID}`,
        authHeader(token)
    );
};

export const fetchCourses = async (token) => {
    return await axios.get(
        `${BASE_URL}/courses`,
        authHeader(token)
    );
};

export const addCourse = async (courseName, token) => {
    return await axios.post(
        `${BASE_URL}/courses`,
        { courseName },
        authHeader(token)
    );
};

export const deleteCourse = async (courseID, token) => {
    return await axios.delete(
        `${BASE_URL}/courses/${courseID}`,
        authHeader(token)
    );
};

export const editCourse = async (courseID, newName, token) => {
    return await axios.put(
        `${BASE_URL}/courses/${courseID}`,
        { courseName: newName },
        authHeader(token)
    );
};

export const fetchAssignments = async (courseID, token) => {
    return await axios.get(
        `${BASE_URL}/courses/${courseID}/assignments`,
        authHeader(token)
    );
};

export const deleteAssignment = async (courseID, assignmentID, token) => {
    return await axios.delete(
        `${BASE_URL}/courses/${courseID}/assignments/${assignmentID}`,
        authHeader(token)
    );
};

export const toggleCompleted = async (courseID, assignmentID, newValue, token) => {
    return await axios.put(
        `${BASE_URL}/courses/${courseID}/assignments/${assignmentID}`,
        { completed: newValue },
        authHeader(token)
    );
};

export const updateAssignmentField = async (
    courseID,
    assignmentID,
    field,
    value,
    token
) => {
    return await axios.put(
        `${BASE_URL}/courses/${courseID}/assignments/${assignmentID}`,
        { [field]: value },
        authHeader(token)
    );
};

export const addAssignment = async (courseID, payload, token) => {
    return await axios.post(
        `${BASE_URL}/courses/${courseID}/assignments`,
        payload,
        authHeader(token)
    );
};