import React, { createContext, useEffect, useState } from "react"

export const DataContext = createContext();

export const DataProvider = ({children}) =>{
const [data, setData] = useState([]);

  //solo se ejecuta al momento de cargar el componente
  //estamos cargando la informacion en el estado del componente
  useEffect(() => { 
    fetch('./productos.json')
      .then(response => response.json())
      .then(datos => setData(datos))
      .catch(error => console.error('Error fetching data:', error));
  }, [])

    return (
      //informacion reactiva cualquier cambio va a repecutir en los componentes con los que estamos trabajando
        <DataContext.Provider value={{data, setData}}>
          { children }
        </DataContext.Provider>
    )
} 