import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'

function App() {
const [todo, settodo] = useState("")
const [todos, settodos] = useState([])
  const handeledit=()=>{

  }

   const handeldelete=()=>{
   
  }

 const handeladd=()=>{
  settodos([...todos, {todo, isCompleted : false}])
  settodo("")
  console.log({todo})
  }

  const handelchange=(e)=>{
   settodo(e.target.value)
  }

  const handelrestart = () => {
  window.location.reload();
}
  return (
    <>
      <Navbar/>
       <div className='container mx-auto my-5 rounded-xl w-6xl p-5 bg-violet-100 h-80'>
        
          <h1 className='font-bold text-xl '>Add TO-DO</h1> 
          <input onChange={handelchange} value={todo} className='border-1 border-solid rounded-md h-8 w-xl justify-between mt-3' type='text'placeholder='Search'/>
          <button onClick={handeladd} className='bg-[#6a7e3f] hover:bg-[#4C5C2D] w-30 h-8 rounded-md ml-2.5'>Add New Task </button>

          <h1 className='font-bold text-xl mt-5'>Your To-DOs</h1>
          <div className="todos">
           { todos.map(item=>{
           return <div key={todo} className="todo flex justify-between my-3 w-1/2">
              <div className={item.isCompleted?"":"line-through"}>{item.todo}</div> 
              <div className="btns">
              <button onClick={handeledit} className='bg-[#6a7e3f] hover:bg-[#4C5C2D] w-15 h-8 rounded-md ml-2.5'>Edit</button>
              <button onClick={handeldelete} className='bg-[#6a7e3f] hover:bg-[#4C5C2D] w-15 h-8 rounded-md ml-2.5'>Delete</button>
        </div>
        </div>

        })}

        <button onClick={handelrestart} className='bg-red-500 hover:bg-red-700 text-white w-25 justify-between my-3 h-8 rounded-md ml-2.5'>
         Clear All</button>

       </div>
       </div>
    </>
  )
}

export default App
