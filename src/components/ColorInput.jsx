import { useState } from "react"

function ColorInput({funcionCargaDeColor}) {

    const [inputColor, setInputColor] = useState("");

    const cambioDeInput = (e) => {
        setInputColor(e.target.value);
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        funcionCargaDeColor(inputColor);
    }

    return <>
        <div className="row">
            <div className="col-12 fs-6 fw-semibold ms-2 my-2">
                <p>Adminstrador de colores</p>
            </div>
            <div className="col-12">
                <div className="row bg-info-subtle py-3">
                    <div className="col-md-6 col-sm-12">
                        <div className="cajaDeColorParaCarga" style={{ backgroundColor: `${inputColor}` }}></div>
                    </div>
                    <div className="col-md-6 col-sm-12">
                        <form id="formularioDeCarga" onSubmit={handleSubmit}>
                            <input className="form-control" placeholder="Ingrese un color" type="text" required value={inputColor} onChange={cambioDeInput} />
                        </form>
                    </div>
                </div>
            </div>
            <div className="col-12 d-flex justify-content-end">
                <button className="btn btn-info text-light my-2 me-2" type="submit" form="formularioDeCarga">Guardar</button>
            </div>
        </div>
    </>
}

export default ColorInput