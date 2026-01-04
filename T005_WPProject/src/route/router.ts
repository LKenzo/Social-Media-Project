import { createBrowserRouter } from "react-router"
import Register from '../Register/register'
import Login from '../Login/login'
import NavLayout from "../Layout/navLayout"
import MainPage from "../MainContent/mainPage"
import Create from "../Create/Create"
import settingsPage from "../settings/settingsPage"
import SearchPage from "../Search/search"
import profilePage from "../profile/profile"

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
        },
        {
            path: "/settings",
            Component: settingsPage
        },
        {
            path: '/search',
            Component: SearchPage
        },
        {
            path: '/profile/:username',
            Component: profilePage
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
    }
])

export default router