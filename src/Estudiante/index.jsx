import { act, useContext } from "react"
import { EstudianteContext } from "../EstudianteContext"

const Estudiante = ({ id, nombre, correo, telefono, curso, estado, activo, onEditar }) => {
    const { onActivar, eliminarEstudiante: onEliminar } = useContext(EstudianteContext)
    return (
        <tr>
            <td>{nombre}</td>
            <td>{correo}</td>
            <td>{telefono}</td>
            <td>{curso}</td>
            <td>{estado}</td>
            <td>{activo ? 'Si' : 'No'}</td>
            <td>
                <button type="button" onClick={() => onEditar({ id, nombre, correo, telefono, curso, estado, activo })} className="btn-editar">Editar</button>
                <button className="btn-eliminar" onClick={() => onEliminar(id)}>Eliminar</button>
                <button className="btn-eliminar" onClick={() => onActivar(id)}>{Boolean(activo) ? 'Desactivar' : 'Activar'}</button>
            </td>
        </tr>
    )
}

export { Estudiante }