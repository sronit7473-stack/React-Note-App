import React, { useState } from 'react'

const App = () => {
  
  const[head1,setHead1] = useState('');
  const[note,setNote] = useState('');

  const[task,setTask] = useState([]);
  
  const formhandler = (e) =>{
    // to prevent the default of form 
    e.preventDefault();
    // copying the task in array
    const copyTask = [...task];
    // adding or pushing the data into the copy array
    copyTask.push({head1,note});
    //setting the value of copy task in the head1
    setTask(copyTask);
    setHead1('');
    setNote('');
  }
  const deleteNote = (index) =>{
    const copyTask = [...task];
    copyTask.splice(index,1);
    setTask(copyTask);
  }
  return (
    <div className='h-screen lg:flex bg-amber-50        text-black'>
      <form 
      onSubmit={(e)=>
        {formhandler(e)}}
      className='flex lg:w-1/2 flex-col items-start p-10 gap-10 '
      >
        <h1 className='text-3xl font-bold'>Your Notes</h1>
        {/*Heading input */}
        <input 
        value={head1}
        onChange={(elem)=>{
          setHead1(elem.target.value);
        }}
        type='text' 
        placeholder='Enter Notes heading'
        className='px-5 py-2 border-2 rounded w-full outline-none font-medium '
        />
        {/* Notes explain input */}
        <textarea 
        className='' 
        type='text' 
        value={note}
        onChange={(elem)=>{
          setNote(elem.target.value)
        }}
        placeholder='Enter Notes heading'
        className='px-5 h-32 py-2 border-2 rounded w-full outline-none font-medium'
        />
        {/*Button input  */}
        <button 
        className='bg-black text-white px-5 py-3 rounded font-medium transition duration-150 active:bg-gray-500 active:scale-95'
        >
        Add Notes
        </button> 
      </form>
      <div className=' py-10 px-5 lg:w-1/2 bg-amber-200 lg:border-l-4'>
        <h1 className='text-3xl font-bold'>Your Notes</h1>
        <div className='flex flex-wrap gap-5 mt-5'>
          {task.map((elem,index)=>{
            return <div key={index} className='flex justify-between flex-col h-52 w-40 bg-cover bg bg-center bg-[url(https://th.bing.com/th/id/OIP.rQE-2z4GsRRsCjlZrqiffwHaKX?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3)] rounded-2xl p-5'>
              <div>
                <h3 className='flex justify-center leading-tight text-xl font-bold wrap-break-word'>{elem.head1}</h3>
                <p className='mt-4 leading-tight wrap-break-word font-medium text-gray-500'>{elem.note}</p>
              </div>
              <button onClick={()=>{
                deleteNote(index)
              }} className='w-full bg-red-600 py-1 text-xs rounded font-bold '>Delete</button>
              </div>
          })}
        </div>
      </div>
    </div>
  )
}

export default App
