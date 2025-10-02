import { useState } from "react";


function Condicional() {

    const [email, setEmail] = useState("");
    const [userEmail, setUserEmail] = useState("");

    function enviarEmail(e){
    e.preventDefault()  // Previne o comportamento padrão do formulário 
    setUserEmail(email); // Atualiza o estado userEmail com o valor do email
    console.log(userEmail)
}

    return (
    <div>
    <h2> Cadastre o seu e-mail</h2>
    <form> 
        <input type="email" placeholder="Digite o seu e-mail" onChange={(e => setEmail(e.target.value))} />
        <button onClick={enviarEmail}>Enviar</button>

    </form>
    {userEmail && (
        <>
        <p> O email do usuario é: {userEmail}</p>
        <button onClick={() => setUserEmail ("")}> Limpar email</button>
        </>
    )}
        

    </div>
    )
    
}
export default Condicional;