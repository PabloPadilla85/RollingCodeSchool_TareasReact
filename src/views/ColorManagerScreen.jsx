import ColorInput from "../components/ColorInput";
import ColorList from "../components/ColorList";
import { useState,useEffect } from "react";

function ColorManagerScreen() {
    
    const [misColores, setMisColores] = useState(JSON.parse(localStorage.getItem("colores")) || []);

    const funcionCargaDeColor = (color) => {
        setMisColores([...misColores, color]);
    };

    const funcionBorrarColor = (color) => {
        setMisColores(
            misColores.filter((auxcolor, index) => {
                return (index != color)
            })
        );
    };

    useEffect(() => {
        localStorage.setItem("colores", JSON.stringify(misColores));
    }, [misColores]);

    return (
        <section className='container efectoSombra d-flex flex-column w-50 py-3 mt-5'>
            <div>
                <ColorInput funcionCargaDeColor={funcionCargaDeColor} />
            </div>
            <div className="d-flex flex-wrap gap-3 justify-content-start">
                <ColorList funcionBorrarColor={funcionBorrarColor} misColores={misColores} />
            </div>
        </section>
    )
}

export default ColorManagerScreen