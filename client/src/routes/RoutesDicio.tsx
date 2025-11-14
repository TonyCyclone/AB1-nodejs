import Home from '../pages/Home/Home'
import AddBook from "../pages/AddBook/AddBook";
import LendBook from "../pages/LendBook/LendBook";

import { FaComputer } from "react-icons/fa6";
import { IoLibrary } from "react-icons/io5";

import { GrDatabase } from "react-icons/gr";

import { GrTransaction } from "react-icons/gr";

import './RoutesDicio.css';

//NOTA: o primeiro elemento deve sempre ser a rota 'home' do site (por consistência com o AppRouter)
export const rotas = [
  {
    texto: <div className='home-button'>
      <div>Bibl's IO Tek</div>
      <FaComputer className='pc-icon'/>
      <IoLibrary className='book-icon'/>
    </div>,
    url: '/home',
    elemento: <Home />
  },
  {
    texto: <div className='nav-button'>
      <div className='hide-if-small'>Livros</div>
      <GrDatabase className='book-db'/>
    </div>,
    url: '/add_book',
    elemento: <AddBook />
  },
  {
    texto: <div className='nav-button'>
      <div className='hide-if-small'>Empréstimos</div>
      <GrTransaction className='book-operat'/>
    </div>,
    url: '/lend_book',
    elemento: <LendBook />
  }
];
