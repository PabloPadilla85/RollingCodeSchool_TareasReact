import { Link, NavLink } from "react-router-dom";

function NavBarApp() {

    const rutas = [
        { id: 1, path: "/", title: "Inicio" },
        { id: 2, path:"colors",title:"Colores"},
        { id: 3, path:"tareas",title:"Tareas" },
        { id: 4, path:"pacientes",title:"Veterinaria"}
    ];

    return <nav className="navbar bg-primary navbar-expand-lg" data-bs-theme="dark" >
        <div className="container-fluid" >

            <Link className="navbar-brand" to="/">
                <i className="bi bi-house"></i>
            </Link>
            <button className="navbar-toggler" type="button"
                aria-controls="navbarNavDropdown"
                aria-expanded="false" aria-label="toggle navigation"
                data-bs-toggle="collapse" data-bs-target="#navbarNavDropdown">
                <span className="navbar-toggler-icon"></span>
            </button>
            
            <div className="collapse navbar-collapse" id="navbarNavDropdown" >
                <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                    {
                        rutas.map( (ruta,index) => (
                            <li className="nav-item" key={index}>
                                <NavLink className="nav-link" to={ruta.path}>
                                    {ruta.title}
                                </NavLink>
                            </li>
                        ) )
                    }
                </ul>
            </div>
        </div>
    </nav>
}

export default NavBarApp