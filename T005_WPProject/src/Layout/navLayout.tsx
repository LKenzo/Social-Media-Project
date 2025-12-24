import { Outlet } from "react-router";
import SideBar from "../Navigation/sidebar";
import "./navLayout.css"

const NavLayout = () => {
    return (
        <div className="layout-wrapper">
            <SideBar/>
            <Outlet/>
        </div>
    )
}

export default NavLayout