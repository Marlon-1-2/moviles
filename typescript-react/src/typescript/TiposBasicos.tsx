
export const TiposBasicos = () => {
    //codigo typescript
    //Tipo de datos
    //cadenas-string
    //let nombre:string | number="Marlon";
    //nombre = 20;
    //let nombre: string = "Marlon";
    //tipos de datos
    const nombre: string = "Marlon";
    const edad:number = 20;
    const donanteOrganos: boolean = true;

    //tipos de datos-arreglos
    const poderes: string[]=["velocidad","volar", "fuerza"];
//agregar elementos al arreglo
    poderes.push("invisibilidad");

    return (
        <div>
            <h3>Tipos basicos</h3>
            {nombre}, {edad}, {donanteOrganos == true ? "Donante" : "No donante"}
            <br />
            {poderes.join(", ")}
        </div>
    )
}
