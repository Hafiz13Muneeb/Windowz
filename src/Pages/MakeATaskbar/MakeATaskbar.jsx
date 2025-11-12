const MakeATaskbar = (props) => {
  return (
    <div className="p-2 bg-black top-0 h-fit w-[100%] absolute flex items-center justify-end">
        <img className="w-5 mx-1 hover:scale-1.1 hover:bg-black cursor-pointer" src="./dash.svg" alt="Minimize" onClick={props.funcMinimize} />
        <img className="mx-1 w-5 hover:scale-1.1 hover:bg-black cursor-pointer" src={props.restore} alt="Restore" onClick={props.funcRestore} />
        <img className="mx-1 w-5 hover:scale-1.1 hover:bg-black cursor-pointer" src={props.cross} alt="Cross" onClick={props.funcCross} />
    </div>
  )
}

export default MakeATaskbar