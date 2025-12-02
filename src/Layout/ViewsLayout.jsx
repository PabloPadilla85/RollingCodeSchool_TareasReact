import { Outlet } from "react-router-dom"
import NavBarApp from "../components/NavBarApp"

function ViewsLayout() {
    return <>
        <header>
            <NavBarApp/>
        </header>
        <main>
            <Outlet/>
        </main>
        <footer>

        </footer>
    </>
}

export default ViewsLayout