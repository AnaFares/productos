import React, { useContext } from 'react'
import { DataContext } from './DataContext'

function ListaProductos () {

    const {data, setData} = useContext(DataContext);

    //hacer click en el boton modificamos una propiedad del estado
    const manejarClick = (event) => {
        const id = event.id;
        setData(prevData => prevData.map (item => 
            item.id === id ? { ...item, status: 'selected'} : item 
        ));
        console.log (setData);
    }

    return (
        <div className="col-md-9">
            <h2>Productos</h2>
            <div className="row">

                {data.map(producto => (

                    <div className="col-md-4 mb-4" key={producto.id}>
                        <div className="card">
                            <div className="card-body">
                                <h5 className="card-title">{producto.nombre}</h5>
                                <p className="card-text">${producto.precio}</p>
                                <button href="#" className="btn btn-primary"
                                    onClick={() => { manejarClick(producto) }} //hacemos una funcion flecha para poder pasarle los datos del producto en el que hemos hecho click
                                >Comprar</button>
                            </div>
                        </div>
                    </div>

                ))}

            </div>
        </div>
    )
}

export default ListaProductos