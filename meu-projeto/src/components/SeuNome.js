

function SeuNome({setNome})  {
    return(
        <div>
        <p>Digite seu Nome:</p>
        <input type="text" placeholder="Seu Nome" onChange={(e)=> setNome(e.target.value)}/>
        </div>
    )
}

export default SeuNome