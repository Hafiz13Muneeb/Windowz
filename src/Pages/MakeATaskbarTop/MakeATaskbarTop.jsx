import React, { useState } from 'react'
import WindowIcon from '@mui/icons-material/Window';

const MakeATaskbarTop = () => {
  const [inpVal, setInpVal] = useState("")
  return (
    <div className="justify-around flex p-2 absolute bottom-0 w-[100%] bg-[#0000006e] backdrop-blur-[10px]">
      <div className="w-1/3" id="top">
        <input className="outline-none px-2 w-[100%] h-10 rounded-[5px] border border-white" type="search" placeholder="Search..." value={inpVal} onChange={(e) => setInpVal(e.target.value)} />
      </div>
      <div className="w-1/3 flex justify-evenly items-center" id="mid">
        <WindowIcon/>
        <WindowIcon/>
        <WindowIcon/>
      </div>
      <div className="w-[1in]" id="bottom">
        <p className="text-[11px]" >12:00</p>
        <p className="text-[11px]" >4/11/2025</p>
      </div>
    </div>
  )
}

export default MakeATaskbarTop