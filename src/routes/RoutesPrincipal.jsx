import { Route,Routes } from "react-router-dom"
import ViewsLayout from "../Layout/ViewsLayout"
import HomeScreen from "../views/HomeScreen"
import ColorManagerScreen from "../views/ColorManagerScreen"
import TaskManagerScreen from "../views/TaskManagerScreen"
import PacientesScreen from "../views/PacientesScreen"

function RoutesPrincipal() {
    return <Routes>
        <Route path="/" element={<ViewsLayout/>}>
            <Route index element={<HomeScreen/>} />
            <Route path="tareas" element={<TaskManagerScreen/>} />
            <Route path="colors" element={<ColorManagerScreen/>} />
            <Route path="pacientes" element={<PacientesScreen/>} />
        </Route>
    </Routes>
}

export default RoutesPrincipal