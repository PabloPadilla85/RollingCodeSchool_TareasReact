import { useEffect, useState } from "react"
import PacientesInput from "../components/PacientesInput";
import PacientesList from "../components/PacientesList";

function PacientesScreen() {
    
    const [pacientes,setPacientes] = useState( 
        JSON.parse(localStorage.getItem("pacientes")) || []
    );

    useEffect( () => {
        localStorage.setItem("pacientes",JSON.stringify(pacientes))
    } ,[pacientes]);

    function cargarPaciente(pacienteNuevo) {
        setPacientes([...pacientes,pacienteNuevo]);
    }

    function borrarPaciente(posicion) {
        setPacientes(
            pacientes.filter( (paciente,index) => {
                return posicion != index
            } )
        );
    }
    
    return <section className="container">
        <div className="row">
            <div className="col-12 d-flex justify-content-center my-2">
                <p className="display-5">Administrador de Pacientes de veterinaria</p>
            </div>
            <div className="col-12">
                <PacientesInput cargarPaciente={cargarPaciente}/>
            </div>
            <div className="col-12">
                <PacientesList pacientes={pacientes} borrarPaciente={borrarPaciente}/>
            </div>
        </div>
    </section>
}

export default PacientesScreen