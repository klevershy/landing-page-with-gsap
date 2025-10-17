import Navbar from "./sections/Navbar"

function App() {
  

  return (

      <div className="relative w-screen min-h-screen overflow-x-hidden">
        <Navbar />
        <section id="home" className="min-h-screen bg-SageGray"/>
        <section id="about" className="min-h-screen bg-blue-950"/>
      </div>

  )
}

export default App
