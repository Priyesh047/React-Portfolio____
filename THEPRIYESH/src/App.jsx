 
 import './App.css'
 import './cssContainer/variables.css'

  import {
  createBrowserRouter,
  RouterProvider,
} from "react-router";

import Home from './pages/Home'
import Navbar from './components/Navbar';
import About from './pages/About';
import Store from './pages/Store';
import Skill from './pages/Skill';
import Contact from './pages/Contact';
import ErrorPage from './pages/ErrorPage';

 

let router = createBrowserRouter([
  {
    path: "/",
    element:
      <div>
        <Navbar />
        <Home />
      </div>
  },
  {
    path: "/about",
    element:
      <div>
        <Navbar />
        <About />
      </div>
  },
  {
    path: "/store",
    element:
      <div>
        <Navbar />
        <Store text="LUKASHA" />
      </div>
  },
  {
    path: "/skill",
    element:
      <div>
        <Navbar />
        <Skill />
      </div>
  },
  {
    path: "/contact",
    element:
      <div>
        <Navbar />
        <Contact />
      </div>
  },
  {
    path: "*",
    element:
      <div>
        <Navbar />
        <ErrorPage />
      </div>
  },
 

]);



function App() {
 

  return (
    <>
      {/* <h1>priyesh....</h1> */}
      <RouterProvider router={router} /> 
    
   
    </>
  )
}

export default App
