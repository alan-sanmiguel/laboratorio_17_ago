import React from 'react'
import {movies} from './assets/movies'
import {bancos} from './assets/bancos'; // ia se equivoco acá

function Primer() {

    // elemento variables 
    const element = '<h1>Hello</h1>';
    const nombre = 'Alan';
    const apellido = 'Sanmiguel';
    const elemento = `<h1>Nombre: ${nombre}</h1>`;
    const nombreCompleto = nombre + '' + apellido;

    console.log(element);
    console.log(nombre + '' + apellido);
    console.log(elemento);
    console.log(nombreCompleto);

    // 1. Componente Hola Mundo AI
    function HolaMundo() {
        return (
        <div>
            <h1>Hola Mundo</h1>
        </div>);
    }

    // 2. Componente con uso de variables AI
    function Saludo() {
        const nombre = 'Carlos';
        const apellido = 'Pérez';
        const edad = 28;
        const ciudad = 'Monterrey';
        
    return (
    <div>
      <h1>Hola, {nombre} {apellido}</h1>
      <p>Edad: {edad} años</p>
      <p>Ciudad: {ciudad}</p>
    </div>
    );}

    function Bancos(){
        return (
        <div>
            <h1>Lista de Bancos</h1>
            <ul>
                {bancos.map((banco) => (
                    <li key={banco.id}>
                        {banco.nombre} — {banco.pais}
                    </li>
                ))}
            </ul>
        </div>);
    }

    // elemento importancia
    // elemento hello world 
    return (
        <div>
        <h3>Lista de películas</h3>
        <ul>
            {movies.map((a) => (
                <li key={a.id}>
                    {a.id} - {a.name}
                </li>
            ))}
        </ul>
            <h1>Hello world</h1>
            <h2>Alan Sanmiguel</h2>
        </div>
    )
}

export default Primer