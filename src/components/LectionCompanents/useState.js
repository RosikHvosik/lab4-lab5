//хуки незя испольщовтаь не в функциональных компонентов
/*
useState - упровление состоянием компанента
useEffect - предназначен дляяперехвата различного рода изменеий компанента которые нельзя обработать внутри
useContext - способ для дочернено елмпанента получить доступ к згачению в родительсокм компаненте
useRef возвращать некрторык изменяемое значение напримеп=р ссылку на html элементы DOM
useMemo позволяет кэшировать результат выполнения функции что бы исбежать повтороного вычесления
*/
/*
import { index } from "d3";
import { useState } from "react";

function TextCompanent (props) {
    const [isVisible, setVisible] = useState(true)

    const pressHeader = () =>{
        setVisible(!isVisible)
    };

    return(
    <>
    <h4 onClick={pressHeader}>
        {props.header}
    </h4>
    {isVisible && <p>{props.text}</p>}
    </>
    );
}

export default TextCompanent;
*/
/*чатсо несколько компонентов должны отражать одни и те же изменябщиеся данны. 
В этом случае надо поднимать общее состояние до ближайшего обшего предка. этот же прием применяться если 
дочернему элементу требуется состояние родителя
*/

import React from "react";
//делаем Голосарий терминов
//переместил в App.js
//const gloss = [{"Переменная" : "Это идентификатор"}, {"Функция": "Это блок кода "}]
import GolossaryHead from "./GolosaryHead";
function Glossary(props) {
    const [activePage, setActivePage] = React.useState("И");
    const updatePgae = (value) =>setActivePage(value)
    let arr = props.list.filter(item => Object.keys(item)[0][0].toUpperCase === activePage);
    const sortArr =  (a, b)=> 
        Object.keys(a)[0] > Object.keys(b)[0] ? 1 : -1;
    arr = arr.sort(sortArr)
    const listDL = arr.map((item, index) => 
    <>
        <dt key ={item}> {Object.keys(item)[0]}</dt>
        <dd keys = {index}> {Object.values(item)[0]}</dd>
    </>
    )

    return(
        <>
        <dl>
            {listDL}
        </dl>
        </>
    )
}

export default Glossary