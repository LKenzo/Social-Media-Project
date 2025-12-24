import { createBrowserRouter } from "react-router"
import Register from '../Register/register'
import Login from '../Login/login'
import Navbar from '../Navigation/sidebar'
import NavLayout from "../Layout/navLayout"
import MainPage from "../MainContent/mainPage"
import CreateModal from "../CreateContent/CreateContentModal"

const router = createBrowserRouter([
    {
        Component: NavLayout,
        children: [{
            path: "",
            Component: MainPage
        }]
    },
    {
        path: "/",
        Component: Navbar
    },
    {
        path: "/login",
        Component: Login
    },
    {   
        path: "/register",
        Component: Register
    },
    {
        path: "/modal",
        Component: CreateModal
    }
])

export default router