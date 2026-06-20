import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';
import './css/index.css';
//import App from './App';
import reportWebVitals from './reportWebVitals';
const root = ReactDOM.createRoot(document.getElementById('root'));

let aligNR = "right";
let aligNL = "left";
const element = (
  <div>
    <hr align ={aligNR}></hr>
    <p align ={aligNR}>Я изучаю React</p>
    <hr align ={aligNL}></hr>
    <p align ={aligNL}>Я изучаю React</p>
  </div>
)


//Свособы написания компаннента
function Hello(props){
  return <h2>Привет, {props.name}!</h2>
}

const Hello2 = (props) => <h2>Hello {props.name}</h2>;

class Helllo3 extends React.Component{
  render(){
    return <h2>Привет, {this.props.name}</h2>
  }
}
const element2 = <Hello name="Alina" />;


//вложенный компанент
function HelloAll(){
  return(
    <div>
      <Hello name= "Alina" />
      <Hello name= "Polina" />
      <Hello name= "Kalina" />
    </div>
  )
}

let element3 = Hello({name:"Филин"});

//Собятия
function ClickButton(props) {
  function press(){
    alert("привет")
  }
  return <button onClick={press}>Приветсвие</button>
}

let button = <ClickButton />

//получение информации о событии
function ClickButton2(props) {
  function press(){
    console.log(Event);
    alert("Привет");
  }
  return <button onClick={press}>Приветсвие</button>
}
let eventButton = <ClickButton2 />


//компаннет со состоянием

let DataforProg = {firstvalue:"10", step:"3"}
function Prog(props){
  let curValu =  +props.firstvalue;
  let step = +props.step;
  //count - переменная, setCount- функция useState(1)-начальное значение переменной в скобках
  const [count, setNextNumber] = useState(1);
//буфер функция для вызова функции изменения 
  const increment =() =>{
    setNextNumber(count+1);
  };

  let number = [];
  for (let i = 0; i < count; i++){
    number.push(curValu + step * i)
  }
  return(
    <div>
      {number.join(' ')}
      <span onClick={increment}>...</span>
    </div>
  )
}

let StateCompanent = <Prog firstvalue="10" step="3" />
root.render(StateCompanent);
reportWebVitals();
