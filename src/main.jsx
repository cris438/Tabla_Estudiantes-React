import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { EstudianteProvider } from './EstudianteContext/index.jsx'
import { ListaEstudiantes } from './ListaEstudiantes/index.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <EstudianteProvider>
      <ListaEstudiantes />
    </EstudianteProvider>
  </StrictMode>,
)
