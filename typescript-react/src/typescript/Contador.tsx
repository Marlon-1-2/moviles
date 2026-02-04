import { useState } from "react"

export const Contador = () => {
    //hook useState: permite cambiar el estado (valor) de variables,arreglos ,objetos ,componentes
    const [contador, setContador] = useState<number>(0);

    //funcion que va a trabajar con el setcontador para actualizar el contador
    const cambiarContador =(numero:number):void => {
        //llamar la funcion setcontador para modificar el estado del contador
        setContador(contador+numero);
    }
    /* const cambiarConta =(numero:number):void => {
        //llamar la funcion setcontador para modificar el estado del contador
        setContador(contador-numero);
    } */
    return (
    <div>
        <h3>Contador: <small>{contador}</small></h3>
        <button className="btn btn-primary"
            onClick={() => cambiarContador(1)}>+1</button>
        &nbsp;
        <button className="btn btn-primary"
        onClick={() => cambiarContador(-1)}>-1</button>
    </div>
    )
}
