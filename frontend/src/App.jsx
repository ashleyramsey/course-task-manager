import { BrowserRouter, Routes, Route } from "react-router-dom";
import AuthPage from "./pages/Auth/AuthPage.jsx";
import Dashboard from "./pages/Dashboard/Dashboard.jsx";
import CoursePage from "./pages/Course/CoursePage.jsx";

function App() {
    return (
        <BrowserRouter>
        <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/login" element={<AuthPage />} />
            <Route path="/courses/:courseID" element={<CoursePage />} />
        </Routes>
        </BrowserRouter>
    );
    
}

export default App;