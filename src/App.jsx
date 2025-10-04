import './App.css'
import About from './components/About'
import Home from './components/Home'
import Navbar from './components/Navbar'
import Products from './components/Products'
import Service from './components/Services'
import Blob from'./components/Blog'
import Newsletter from './components/Newsletter'
import Myfooter from './components/Myfooter'
function App() {

  return (
    <>
<Navbar />
<Home/>
<Service/>
<About/>
<Products/>
<Blob/>
<Newsletter/>
<Myfooter/>
    </>
  )
}

export default App
