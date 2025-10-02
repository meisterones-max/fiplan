function Pessoa({name,idade,profissao,foto}) {
    return(
        <div>
            <p>Nome: {name}</p>
            <p>Idade: {idade}</p>
            <p>Profissão: {profissao}</p>
            <img src={foto} alt={name} />
            </div>
    )
}
export default Pessoa;