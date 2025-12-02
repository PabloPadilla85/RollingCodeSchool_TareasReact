import { useEffect, useState } from "react"
import TareaInput from "../components/TareaInput";
import TareaList from "../components/TareaList";

function TaskManagerScreen() {

    const [tareas,setTarea] = useState(
        JSON.parse(localStorage.getItem("tareas")) || []
    );

    useEffect( () => {
        localStorage.setItem("tareas",JSON.stringify(tareas))
    } ,[tareas]);
    
    function cargarTarea(tareaNueva) {
        setTarea([...tareas,tareaNueva]);
    };

    function borrarTarea(posicionTarea){
        setTarea(
            tareas.filter( (tarea,index) => {
                return ( posicionTarea != index )
            } )
        )
    };

    return (
        <section className="container">
            <div className="row border border-black p-2 m-2">
                <div className="col-12 d-flex justify-content-center">
                    <p className="display-3">Bienvenido</p>
                </div>
                <div className="col-12 d-flex justify-content-center mb-3">
                    <TareaInput cargarTarea={cargarTarea} />
                </div>
                <div className="col-12 d-flex justify-content-center">
                    <div className="d-flex flex-column w-75 gap-2">
                        <TareaList tareas={tareas} borrarTarea={borrarTarea} />
                    </div>
                </div>
            </div>
        </section>
    )
}

export default TaskManagerScreen