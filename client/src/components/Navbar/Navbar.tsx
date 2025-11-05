import "./Navbar.css";

import { rotas } from "../../routes/RoutesDicio";
import { Link } from "react-router";

export default function Navbar(){
    return(
    <div className="navbar-container">
      <nav className="navbar">
        <ul>
          <Link className="link" to={rotas[0].url}>
            <li>
              {rotas[0].texto}
            </li>
          </Link>
          <li className="filler"></li>
          {rotas.slice(1, (rotas.length)).map((rota, idx) => (
            <Link className="link" key={idx} to={rota.url}>
              <li>
                {rota.texto}
              </li>
            </Link>
          ))}
        </ul>
      </nav>
    </div>
    )
}