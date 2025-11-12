
const MakeIcon = (props) => {
    return (
        <div onClick={props.func} className="select-none cursor-pointer [draggable='false'] bg-[#8080807a] backdrop-blur-[10px] rounded-[2px] min-w-[2in] w-fit flex items-end justify-evenly m-1 gap-1 p-4">
            <img className='w-10' src={props.svg} alt="this PC" />
            <p>{props.name}</p>
        </div>
    )
}

export default MakeIcon