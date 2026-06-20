import { useState } from "react";
import TableHead from './TableHead.js';
import TableBody from './TableBody.js';
import Filter from './Filter.js';

const Table = (props) => {
  const isPaginated = props.isPaginated !== false;
  
  
  const [activePage, setActivePage] = useState("1");

  const changeActive = (event) => {
    setActivePage(event.target.innerHTML);
  };

  // Используем props.data напрямую — это отфильтрованные данные из App
  const amountRows = isPaginated ? Number(props.amountRows) : props.data.length;
  const n = Math.ceil(props.data.length / amountRows);
  const arr = Array.from({ length: n }, (v, i) => i + 1);

  const pages = arr.map((item, index) => (
    <span 
      key={index} 
      onClick={changeActive}
      className={activePage === String(item) ? "active-page" : "page-number"}
    >
      {item}
    </span>
  ));

  return (
    <>
      <h4>Фильтры</h4>
      <Filter 
        filtering={props.filtering}   // ← передаём функцию из App напрямую
        fullData={props.fullData}
      />
      <table>
        <TableHead head={Object.keys(props.fullData[0])} />
        <TableBody 
          body={props.data}            // ← используем props.data
          amountRows={amountRows} 
          numPage={activePage} 
        />
      </table>
      {isPaginated && (
        <div>
          {pages}
        </div>
      )}
    </>
  );
};

export default Table;