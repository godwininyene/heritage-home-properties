import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from "react-router-dom"
import './App.css'
//Layouts
import BaseLayout from "./layouts/BaseLayout"
//Base pages
import Home from "./pages/Home"
import Properties from "./pages/Properties"
import PropertyDetails from "./pages/PropertyDetail"
import About from "./pages/About"


function App() {
  const router = createBrowserRouter(createRoutesFromElements(
    <>

      <Route path='/' element={<BaseLayout />}> 
        <Route index element={<Home />} />
        <Route path='properties' element={<Properties />} />
        <Route path='properties/:id' element={<PropertyDetails />} />
        <Route path='about' element={<About />} />
      </Route>
    
    </>
  ))

  return (
    <RouterProvider router={router} />
  )
}

export default App
