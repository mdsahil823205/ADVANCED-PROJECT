import { createBrowserRouter } from "react-router-dom";
import App from "./App.jsx"
import Home from "../feature/download/pages/Home.jsx"
import Login from "../feature/authentication/pages/Login.jsx";
import Register from "../feature/authentication/pages/Register.jsx";
const router = createBrowserRouter([
    {
        path: "/",
        element: <Home />,
    },
    {
        path: "/login",
        element: <Login />
    },
    {
        path: "/register",
        element: <Register />
    }
]);

export default router;