import { BrowserRouter, Routes, Route } from "react-router";
import Home from '../pages/Home/Home'
import AddBook from "../pages/AddBook/AddBook";
import LendBook from "../pages/LendBook/LendBook";
import ReturnBook from "../pages/ReturnBook/ReturnBook";

export const rotas = [
  {
    texto: "Bibl's IO Tek 💻📚",
    url: '/home',
    elemento: <Home/>
  },
  {
    texto: 'Livros',
    url: '/add_book',
    elemento: <AddBook/>
  },
  {
    texto: 'Empréstimos',
    url: '/lend_book',
    elemento: <LendBook/>
  },
  {
    texto: 'Devoluções',
    url: '/return_book',
    elemento: <ReturnBook/>
  }
];

export default function AppRouter(){
  return(
    <BrowserRouter>
      <Routes>
        <Route path = '/' element={<Home/>}/>
        {rotas.map((rota, chave)=>(
          <Route key={chave} path={rota.url} element={rota.elemento}/>
        ))}
      </Routes>
    </BrowserRouter>
  );
}
