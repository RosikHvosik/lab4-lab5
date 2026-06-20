import { useState } from "react";

const Filter = (props) => {
  const [filterValues, setFilterValues] = useState({
    "Название": "",
    "Тип": "",
    "Страна": "",
    "Город": "",
    "Год от": "",
    "Год до": "",
    "Высота от": "",
    "Высота до": ""
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFilterValues(prev => ({
        //распаковка массима
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (event) => {
    //предотврощает перезагрузку страницы для элемента
    event.preventDefault();
    
    const filterField = {
      "Название": filterValues["Название"].toLowerCase(),
      "Тип": filterValues["Тип"].toLowerCase(),
      "Страна": filterValues["Страна"].toLowerCase(),
      "Город": filterValues["Город"].toLowerCase(),
      "Год": [
        filterValues["Год от"] === "" ? -Infinity : Number(filterValues["Год от"]),
        filterValues["Год до"] === "" ? Infinity : Number(filterValues["Год до"])
      ],
      "Высота": [
        filterValues["Высота от"] === "" ? -Infinity : Number(filterValues["Высота от"]),
        filterValues["Высота до"] === "" ? Infinity : Number(filterValues["Высота до"])
      ]
    };

    let arr = props.fullData;

    // Текстовые фильтры
    for (const key of ["Название", "Тип", "Страна", "Город"]) {
      if (filterField[key]) {
        arr = arr.filter(item => 
          item[key].toLowerCase().includes(filterField[key])
        );
      }
    }

    for (const key of ["Год", "Высота"]) {
      const [min, max] = filterField[key];
      arr = arr.filter(item => 
        item[key] >= min && item[key] <= max
      );
    }

    props.filtering(arr);
  };

  const handleReset = (event) => {
    event.preventDefault();
    setFilterValues({
      "Название": "",
      "Тип": "",
      "Страна": "",
      "Город": "",
      "Год от": "",
      "Год до": "",
      "Высота от": "",
      "Высота до": ""
    });
    props.filtering(props.fullData);
  };

  return (
    <form onSubmit={handleSubmit} onReset={handleReset}>
      <p>
        <label>Название: </label>
        <input 
          name="Название" 
          type="text" 
          value={filterValues["Название"]}
          onChange={handleChange}
        />
      </p>
      <p>
        <label>Тип: </label>
        <input 
          name="Тип" 
          type="text" 
          value={filterValues["Тип"]}
          onChange={handleChange}
        />
      </p>
      <p>
        <label>Страна: </label>
        <input 
          name="Страна" 
          type="text" 
          value={filterValues["Страна"]}
          onChange={handleChange}
        />
      </p>
      <p>
        <label>Город: </label>
        <input 
          name="Город" 
          type="text" 
          value={filterValues["Город"]}
          onChange={handleChange}
        />
      </p>
      <p>
        <label>Год от: </label>
        <input 
          name="Год от" 
          type="number" 
          value={filterValues["Год от"]}
          onChange={handleChange}
        />
      </p>
      <p>
        <label>Год до: </label>
        <input 
          name="Год до" 
          type="number" 
          value={filterValues["Год до"]}
          onChange={handleChange}
        />
      </p>
      <p>
        <label>Высота от: </label>
        <input 
          name="Высота от" 
          type="number" 
          value={filterValues["Высота от"]}
          onChange={handleChange}
        />
      </p>
      <p>
        <label>Высота до: </label>
        <input 
          name="Высота до" 
          type="number" 
          value={filterValues["Высота до"]}
          onChange={handleChange}
        />
      </p>
      <p>
        <button type="submit">Фильтровать</button>
        <button type="reset">Очистить фильтр</button>
      </p>
    </form>
  );
};

export default Filter;