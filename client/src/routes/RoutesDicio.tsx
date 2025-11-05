import Home from '../pages/Home/Home'
import AddBook from "../pages/AddBook/AddBook";
import LendBook from "../pages/LendBook/LendBook";
import ReturnBook from "../pages/ReturnBook/ReturnBook";

import { FaComputer } from "react-icons/fa6";
import { IoLibrary } from "react-icons/io5";

import { GrDatabase } from "react-icons/gr";

import { LuBookMinus } from "react-icons/lu";

import { LuBookPlus } from "react-icons/lu";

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
      <LuBookMinus className='book-operat'/>
    </div>,
    url: '/lend_book',
    elemento: <LendBook />
  },
  {
    texto: <div className='nav-button'>
      <div className='hide-if-small'  >Devoluções</div>
      <LuBookPlus className='book-operat'/>
    </div>,
    url: '/return_book',
    elemento: <ReturnBook />
  }
];
