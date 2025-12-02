function TareaList({ tareas, borrarTarea }) {
    return <>
        {
            tareas.map((tarea, index) => (
                <div className="border border-black px-2 pt-2" key={index}>
                    <p className="fs-6 fw-medium float-start">{tarea[0].toUpperCase() + tarea.slice(1)}</p>
                    <button className="rounded-circle border border-secondary bg-dark-subtle float-end"
                        onClick={() => { borrarTarea(index) }}
                        type="button">
                        <i className="bi bi-x"></i>
                    </button>
                </div>
            ))
        }
    </>
}

export default TareaList