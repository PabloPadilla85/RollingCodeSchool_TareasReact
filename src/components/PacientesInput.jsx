import { useState } from "react";

function PacientesInput({ cargarPaciente }) {

    const [nombre, setNombre] = useState("");
    const [duenio, setDuenio] = useState("");
    const [fecha, setFecha] = useState("");
    const [hora, setHora] = useState("");
    const [sintomas, setSintomas] = useState("");

    const changeInput = (evento) => {
        switch (evento.target.id) {
            case "Nombre":
                setNombre(evento.target.value);
                break;
            case "Duenio":
                setDuenio(evento.target.value);
                break;
            case "Fecha":
                setFecha(evento.target.value);
                break;
            case "Hora":
                setHora(evento.target.value);
                break;
            case "Sintomas":
                setSintomas(evento.target.value);
                break;
            default:
                break;
        }
    }


    function handleSubmit(evento) {
        evento.preventDefault();
        let aux = {
            nombre: nombre,
            duenio: duenio,
            fecha: fecha,
            hora: hora,
            sintomas: sintomas
        };
        cargarPaciente(aux);
    }

    return <section className="d-flex flex-column gap-3">
        <div>
            <p className="fw-bold">Llenar el formulario para crear una cita</p>
        </div>
        <div className="bg-info-subtle p-3">
            <form onSubmit={handleSubmit} id="formularioPaciente">
                <div className="row">

                    <div className="col-12">
                        <label className="form-label">Nombre de mascota: </label>
                        <input className="form-control form-control-sm" value={nombre} onChange={changeInput} required placeholder="Nombre de mascota" type="text" id="Nombre" />
                    </div>

                    <div className="col-12">
                        <label className="form-label">Nombre de dueño: </label>
                        <input className="form-control form-control-sm" value={duenio} onChange={changeInput} required placeholder="Nombre de dueño" type="text" id="Duenio" />
                    </div>

                    <div className="col-6">
                        <label className="form-label">Fecha: </label>
                        <input className="form-control form-control-sm" value={fecha} onChange={changeInput} required placeholder="dd/mm/yy" type="text" id="Fecha" />
                    </div>

                    <div className="col-6">
                        <label className="form-label">Hora: </label>
                        <input className="form-control form-control-sm" value={hora} onChange={changeInput} required placeholder="hh:mm" type="text" id="Hora" />
                    </div>

                    <div className="col-12">
                        <label className="form-label">Sintomas: </label>
                        <input className="form-control form-control-sm" value={sintomas} onChange={changeInput} required placeholder="Describir sintomas" type="text" id="Sintomas" />
                    </div>
                </div>

            </form>
        </div>
        <div className="d-flex justify-content-center">
            <button className="btn btn-primary" type="submit" form="formularioPaciente">
                Agregar nueva cita
            </button>
        </div>
    </section>
}

export default PacientesInput