import { useEffect, useState } from "react"

export const HookUseEffect = () => {
    //hook usestate: permite cambiar el estado de una variable,objeto....
    const [valor, setValor] = useState<boolean>(false);
    //funcion que trabaja con el setvalor para cambiar el estado
    const cambiarValor = (): void => {
        setValor(!valor);
    }
    //hook UseEffect: permite ejecutar codigo en segundo plano dentro de nuestro componente
    //1- Se monta o se carga el componente (simepre)
    //2- Si existe una lista de componentes
    useEffect(() => {
        //codigo a ejecutar en segundo plano
        console.log("Desde el useeffect")
    }, [valor])  //[]corchetes vacios no tiene dependecias
    //eliminar los corchetes para que se ejecute el hook cada vez que el componente sufre un cambio
    return (
        <div>
            <h3>HookUseEffect</h3>
            <button onClick={cambiarValor}>Cambiar</button>
        </div>
    )
}
