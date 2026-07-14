import React from "react";
import { useState } from "react";

const EstudianteContext = React.createContext()

const EstudianteProvider = ({ children }) => {
    const [estudiantes, setEstudiantes] = useState([
        {
            id: 1,
            nombre: 'Jochis Macario',
            correo: 'jm@gmail.com',
            telefono: '123456789',
            curso: 'Desarrollo de Software',
            estado: 'Solvente',
            activo: true
        },
        {
            id: 2,
            nombre: 'Christian',
            correo: 'chris@gmail.com',
            telefono: '1234556789',
            curso: 'Desarrollo de Software',
            estado: 'Insolvente',
            activo: false
        }
    ])

    const [isModalOpen, setIsModalOpen] = useState(false)
    const [estudianteEnEdicion, setEstudianteEnEdicion] = useState(null)

    const abrirCrear = () => {
        setEstudianteEnEdicion(null)
        setIsModalOpen(true)
    }

    const abrirEditar = (estudiante) => {
        setEstudianteEnEdicion(estudiante)
        setIsModalOpen(true)
    }

    const cerrarModal = () => {
        setIsModalOpen(false)
        setEstudianteEnEdicion(null)
    }

    const guardarDesdeFormulario = (estudianteForm) => {
        guardarEstudiante(estudianteForm)
        cerrarModal()
    }
    const eliminarEstudiante = (id) => {
        let newEstudiantes = [...estudiantes]
        newEstudiantes = newEstudiantes.filter(estudiante => estudiante.id != id)
        setEstudiantes(newEstudiantes)
    }

    const guardarEstudiante = (estudianteForm) => {
        if (estudianteForm.id) {
            const estudiantesActualizados = estudiantes.map((estudiante) => (
                estudiante.id === estudianteForm.id ? { ...estudiante, ...estudianteForm } : estudiante
            ))

            setEstudiantes(estudiantesActualizados)
            return
        }

        const ultimoId = estudiantes.length > 0 ? Math.max(...estudiantes.map((estudiante) => estudiante.id)) : 0
        const nuevoEstudiante = {
            ...estudianteForm,
            id: ultimoId + 1,
        }

        setEstudiantes((prev) => [...prev, nuevoEstudiante])
    }

    const onActivar = (id) => {
        const estudiantesActualizados = estudiantes.map((estudiante) => (
            estudiante.id === id ? { ...estudiante.activo = estudiante.activo ? false : true, ...estudiante } : estudiante
        ))

        setEstudiantes(estudiantesActualizados)
        return
    }

    return (
        <EstudianteContext.Provider value={{
            estudiantes,
            onActivar,
            eliminarEstudiante,
            guardarEstudiante,
            abrirCrear,
            abrirEditar,
            cerrarModal,
            guardarDesdeFormulario,
            isModalOpen,
            estudianteEnEdicion
        }}>
            {children}
        </EstudianteContext.Provider>
    );
}

export { EstudianteProvider, EstudianteContext };