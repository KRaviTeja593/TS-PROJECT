import Navbar from "./components/Navbar"    
import Home from "./components/Home"
import Service from "./components/Service"
import Contact from "./components/Contact"
import Footer from "./components/Footer"
import { BrowserRouter,Routes,Route } from "react-router-dom"

function App() {

  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/Service" element={<Service />} />
          <Route path="/Contact" element={<Contact />} />
        </Routes><hr/>
        <Footer />
      </BrowserRouter>
      
    </>
  )
}

export default App
