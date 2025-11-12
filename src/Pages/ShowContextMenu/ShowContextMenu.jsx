const ShowContextMenu = (props) => {
    const allKeys = Object.keys(props.items)

    return (
        <div
            style={{ "left": props.positions.x, "top": props.positions.y }}
            className={"absolute bg-[rgba(0,0,0,0.47)] backdrop-blur-[10px] py-[20px] px-[30px] rounded-[5px]"}
        >
            {allKeys.map(elem => {
                return <p key={elem} className="hover:text-gray-500" style={{"gap":"5px"}} onClick={props.items[elem]}>{elem}</p>
            })}
        </div>
    );
}

export default ShowContextMenu