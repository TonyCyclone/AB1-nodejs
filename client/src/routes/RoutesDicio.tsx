import Home from '../pages/Home/Home'
import AddBook from "../pages/AddBook/AddBook";
import LendBook from "../pages/LendBook/LendBook";
import ReturnBook from "../pages/ReturnBook/ReturnBook";

//NOTA: o primeiro elemento deve sempre ser a rota 'home' do site (por consistência com o AppRouter)
export const rotas = [
  {
    texto: 'Bibl\'s IO Tek 💻📚',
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
