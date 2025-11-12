import { useContext, useState } from 'react'
import MakeIcon from './MakeIcon'
import ShowContextMenu from '../ShowContextMenu/ShowContextMenu'
import Cmd from '../Command prompt/Cmd';
import { CmdIsOpen } from '../../components/context';
import MakeATaskbarTop from '../MakeATaskbarTop/MakeATaskbarTop';

const Desktop = () => {
  const { isOpen, setIsOpen } = useContext(CmdIsOpen);
  const [showMenu, setShowMenu] = useState(false);
  const [popupPosition, setPopupPosition] = useState({ x: 0, y: 0 });

  function pageReload() {
    window.location.reload()
  }
  const items = {
    "Refresh": pageReload,
    "CMD": () => {setIsOpen(true);setShowMenu(false)},
    "Sort": () => { alert("Sorted");setShowMenu(false) },
    "Test": () => {alert("Tested!");setShowMenu(false)}
  }
  return (
    <div onContextMenu={(e) => {
      e.preventDefault()
      setShowMenu(true)
      setPopupPosition({ x: e.pageX, y: e.pageY })
    }}
    onClick={()=>{setIsOpen ? setShowMenu(false): null}}
      className="select-none [draggable='false'] h-screen w-screen overflow-hidden text-white bg-[url('https://cdn.pixabay.com/photo/2021/06/02/18/07/woman-6305122_640.jpg')] bg-no-repeat bg-cover bg-center w-fit h-auto overflow-hidden">
      <MakeIcon func={() => { console.log("ThisPC Runned!") }} svg={"https://cdn.pixabay.com/photo/2012/04/13/17/00/lcd-32872_640.png"} name={"This PC"} />
      <MakeIcon svg={"https://cdn.pixabay.com/photo/2014/03/25/15/18/recycle-296463_640.png"} name={"Recyle Bin"} func={() => { console.log("RecyleBin runned!") }} />
      {showMenu && <ShowContextMenu positions={popupPosition} items={items} />}
      {isOpen && <Cmd />}
      <MakeATaskbarTop />
    </div>
  )
}

export default Desktop