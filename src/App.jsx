import { useState } from "react"
import './App.css'

function App() {
  const [color, setColor] = useState("olive")
  return (
    <div className="w-full h-screen duration-200"
    style={{backgroundColor: color}}>
      <div className="flex flex-wrap justify-center bottom-12 insert-x-0 px-2">
        <div className="flex flex-wrap justify-center gap-3 shadow-lg bg-white px-3 py-2 rounded-3xl mt-7">
          <button
          onClick={() => setColor("indigo")} 
          className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
          style={{backgroundColor: 'indigo'}}
          >Indigo</button>
          <button 
          className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
          style={{backgroundColor: 'teal'}}
          onClick={() => setColor("teal")}
          >Teal</button>
          <button 
          className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
          style={{backgroundColor: 'lavender'}}
          onClick={() => setColor("lavender")}
          >lavender</button>
          <button 
          className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
          style={{backgroundColor: 'crimson'}}
          onClick={() => setColor("crimson")}
          >Crimson</button>
          <button 
          className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
          style={{backgroundColor: 'cyan'}}
          onClick={() => setColor("cyan")}
          >Cyan</button>
          <button 
          className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
          style={{backgroundColor: 'plum'}}
          onClick={() => setColor("plum")}
          >Plum</button>
          <button 
          className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
          style={{backgroundColor: 'gold'}}
          onClick={() => setColor("gold")}
          >Gold</button>
          <button 
          className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
          style={{backgroundColor: 'coral'}}
          onClick={() => setColor("coral")}
          >Coral</button>
        </div>
      </div>
    </div>
  )
}

export default App