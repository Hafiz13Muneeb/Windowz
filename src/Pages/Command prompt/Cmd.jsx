import React, { useContext } from 'react'
import MakeATaskbar from '../MakeATaskbar/MakeATaskbar'
import { CmdIsOpen } from '../../components/context'

const Cmd = () => {
  const { setIsOpen } = useContext(CmdIsOpen)
  function funcRestore(){alert('Restore ho gya!')}
  function funcMinimize(){alert('Minimize ho gya!')}
  function funcCross(){
    setIsOpen(false)
  }
  return (
    <div className="relative pt-[27px] resizable-div bg-gray-700 m-[5px] max-w-[90%] w-[50%]">
      <div>
        <MakeATaskbar
        funcMinimize={funcMinimize}
        funcRestore={funcRestore}
        funcCross={funcCross}
        minimize=""
        restore="https://cdn.pixabay.com/photo/2014/03/25/15/18/recycle-296463_640.png"
        cross="https://cdn.pixabay.com/photo/2017/11/10/05/24/delete-2935433_640.png" 
        />
        <textarea
          className="mt-3 outline-none w-[100%] max-w-[98%] min-w[20%] h-[4in] min-h-[30%] max-h-[98%] text-white"
        >
        </textarea>
      </div>
    </div>
  )
}

export default Cmd
