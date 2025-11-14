import { BrowserRouter, Routes, Route } from "react-router";
import { rotas } from "./RoutesDicio";

export default function AppRouter(){
  return(
    <BrowserRouter>
      <Routes>
        <Route path = '/' element={rotas[0].elemento}/>
        {rotas.map((rota, chave)=>(
          <Route key={chave} path={rota.url} element={rota.elemento}/>
        ))}
      </Routes>
    </BrowserRouter>
  );
}
