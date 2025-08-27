/*
import React from 'react';
import ReactDOM from 'react-dom/client';
import QuestionsRemaining from "../../pages/QuestionsRemaining/QuestionsRemaining";
*/
/*
function renderRemainingQuestions(){
    const root = ReactDOM.createRoot(document.getElementById('root'));
    root.render(
        <React.StrictMode>
            <QuestionsRemaining/>
            </React.StrictMode>
            )
            }
            */
import "./HorizMenu.css";

export default function HorizMenu({items = [
    {
        texto: 'botão 1',
        onClick: ()=>{console.log('botão 1 default')},
    },
    {
        texto: 'botão 2',
        onClick: ()=>{console.log('botão 2 default')},
    }
]}){
    return(
        <div className="horiz-menu">
            <div className="horizontal-menu">
                <h2>
                    Bibl's IO Tek 💻📚
                </h2>
                <ul>
                    {items.map((item, idx) => (
                        <li key={idx} onClick={item.onClick}>
                            {item.texto}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    )
}