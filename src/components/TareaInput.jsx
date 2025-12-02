import { useState } from "react"

function TareaInput({cargarTarea}) {

    const [tareaNueva,setTareaNueva] = useState("");

    function handleInput(evento) {
        setTareaNueva(evento.target.value)
    }

    function handleSubmit(evento) {
        evento.preventDefault();
        cargarTarea(tareaNueva);
    }

    return <section className="text-center">
        <div>
            <p className="fs-5">Ingresa tus tareas</p>
        </div>
        <div>
            <form onSubmit={handleSubmit}>
                <input type="text" value={tareaNueva} onChange={handleInput} required placeholder="Tarea..." />
            </form>
        </div>
    </section>
}

export default TareaInput