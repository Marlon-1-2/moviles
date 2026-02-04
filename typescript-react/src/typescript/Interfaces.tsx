//crear una interface que define la estructura del objeto persona
interface Persona{
    nombreCompleto:string;
    edad:number;
    direccion:Direccion;
}
interface Direccion{
    pais:string;
    ciudad:string;
    casaNumero:number;
}
export const Interfaces = () => {

    //crear un objeto
    const persona:Persona = {
        nombreCompleto: "Marlon Minango",
        edad:20,
        direccion:{
            pais: "Ecuador",
            ciudad: "Quito",
            casaNumero : 365
        }
    }

  return (
    <div>
        <h3>Interfaces</h3>
        {JSON.stringify(persona)}
    </div>
  )
}
