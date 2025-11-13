//Estructura de navegación con React Router DOM
//Página inicial: Login
//Otras páginas: Home, Reports y ErrorPage

import './App.css'

//Importamos las páginas
import Login from './pages/Login'
import Home from './pages/Home'
import Reports from './pages/Reports'
import ErrorPage from "./pages/ErrorPage"; //Importamos la nueva página

//Importamos las funciones necesarias para la navegación
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

//Definimos las rutas del proyecto
const router = createBrowserRouter([
  {
    path: "/",
    errorElement: <ErrorPage />, //Página de error personalizada
    children: [
      {
        index: true, //Página principal
        element: <Login />, //muestra Login al entrar en "/"
      },
      {
        path: 'home', //ruta /home
        element: <Home />, //muestra Home
      },
      {
        path: 'reports', //ruta /reports
        element: <Reports />, //muestra Reports
      },
    ],
  },
])

//Componente principal que renderiza el Router
function App() {
  return (
    //'RouterProvider' activa el sistema de rutas
    <RouterProvider router={router} />
  )
}

export default App