import { useEffect, useState } from "react"
import { reqResApi } from "../api/reqRes";
import type { ListaUsuarios, Usuario } from "../interfaces/interfaceUsers";

export const Usuarios = () => {
    //hook usestate: permite manejar el estado de la lista de usuarios
    const [users,setUsers] = useState<Usuario[]>([]);

    //hook useeffect: permite ejecutar el codigo en segundo plano 
    useEffect(() => {
        //llamar ala API
        reqResApi.get<ListaUsuarios>("/users")
            .then(resp => {
                //console.log(resp.data.data);
                //modificar el valor de mi arreglo users con el arreglo API
                setUsers(resp.data.data);
            })
            .catch(console.log);
    }, []);

    //funcion para mostrar dinamicamenete la lista de usuarios en la tabla
    const itemUsuario = (usuario: Usuario) =>{
        return(
            <tr>
                        <td>Foto</td>
                        <td>Marlon Minango</td>
                        <td>marlon@gmail.com</td>
                    </tr>
        )
    }

    return (
        <div>
            <h3 className="mb-3">Lista de Usuarios</h3>
            <table className="table table-striped table-hover table-bordered">
                <thead className="table-dark">
                    <tr>
                        <th>Avatar</th>
                        <th>Nombre</th>
                        <th>Email</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Foto</td>
                        <td>Marlon Minango</td>
                        <td>marlon@gmail.com</td>
                    </tr>
                </tbody>
            </table>
        </div>
    )
}