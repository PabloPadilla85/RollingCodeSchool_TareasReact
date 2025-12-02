function PacientesList({ pacientes, borrarPaciente }) {
    return <section className="d-flex flex-wrap gap-2 mt-3 mb-3">
        {
            pacientes.map((paciente, index) => (
                <div className="card" key={index}>
                    <div className="card-body">
                        <div className="d-flex align-items-center gap-2">
                            <i className="bi bi-person-circle fs-2"></i>
                            <div>
                                <p className="card-title fs-5 fw-medium">Mascota: {paciente.nombre}</p>
                                <p className="card-title fs-6 fw-light">Dueño: {paciente.duenio}</p>
                            </div>
                        </div>
                        <div className="bg-info-subtle p-3">
                            <div className="d-flex gap-2">
                                <p className="card-text" >Fecha:</p>
                                <p className="card-text" >{paciente.fecha}</p>
                            </div>
                            <div className="d-flex gap-2">
                                <p className="card-text" >Hora:</p>
                                <p className="card-text" >{paciente.hora}</p>
                            </div>
                            <div className="d-flex gap-2">
                                <p className="card-text" >Sintomas:</p>
                                <p className="card-text">{paciente.sintomas}</p>
                            </div>
                        </div>
                    </div>
                    <div className="d-flex justify-content-end p-2">
                        <button className="btn btn-danger" type="button" onClick={() => { borrarPaciente(index) }} >Borrar</button>
                    </div>
                </div>
            ))
        }
    </section>
}

export default PacientesList