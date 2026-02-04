
export const Funciones = () => {
    //Funciones return
    const sumar = ():number => {
        //llamar funcion void
        mensaje();
        return 10+15;

    }

    //funciones con parametros
    const multiplicar = (num1:number, num2:number):number =>{
        return num1*num2;
    }

    //funciones void
    const mensaje = () => {
        console.log("Hola mundo");
    }

  return (
    <div>
        <h3>Funciones</h3>
        <span>El resultado de la suma es: {sumar()}</span>
        <br />
        <span>El resultado de la multiplicaion es: {multiplicar(7,5)}</span>
    </div>
  )
}
