import { createBrowserRouter } from "react-router"
import Register from '../Register/register'
import Login from '../Login/login'
import Navbar from '../Navigation/sidebar'
import NavLayout from "../Layout/navLayout"
import MainPage from "../MainContent/mainPage"
import Create from "../Create/Create"
import settingsPage from "../settings/settingsPage"

const router = createBrowserRouter([
    {
        Component: NavLayout,
        children: [{
            path: "/home",
            Component: MainPage
        },
        {
            path:  "/create",
            Component: Create
        }
    ]
    },
    {
        path: "",
        Component: Login
    },
    {   
        path: "/register",
        Component: Register
    },
    {
        path: "/settings",
        Component: settingsPage
    }
])

export default router