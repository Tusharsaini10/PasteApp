import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import { addToPastes, UpdateToPastes } from '../redux/PasteSlice';


const Home = () => {
  const [title, setTitle] = useState('');
  const [value, setValue] = useState('');
  const [searchParams, setSearchParams] = useSearchParams();
  const pasteId = searchParams.get('pasteId');
  const dispatch = useDispatch();
  const allPastes = useSelector((state) => state.paste.pastes);



  function createPaste(){
        const paste = {
          title : title,
          content : value,
          _id:pasteId ||
           Date.now().toString(36),
          createAt:new Date().toISOString(),
        }
        
        if(pasteId){
            //update
            dispatch(UpdateToPastes(paste));
        }
        else{
            //create
            dispatch(addToPastes(paste));
        }
        
        setTitle('');
        setValue('');
        setSearchParams({});
  }

  return (
    <div>
      <div className='flex flex-row gap-7 place-content-between'>
      <input
        className='p-1 rounded-2xl mt-2 w-{67%} pl-4'
        type='text'
        placeholder='Enter Title Here'
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <button className='p-2 rounded-2xl mt-2'
      onClick={createPaste}>
        {pasteId ? "Update My Paste" : "Create My Paste"}

      </button>
    </div>
    <div className='mt-8'>
      <textarea
      className="rounded-2xl mt-4 min-w-[500px] p-4"
      value={value}
        placeholder="Enter Content Here"
        onChange={(e)=>setValue(e.target.value) }
        rows = {20}
        cols={80}
        
      />
        
     
    </div>
    </div>
  )
}

export default Home
