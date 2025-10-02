
import { useState } from "react";

function Form() {

    function cadastrarUsuario(e){
        e.preventDefault(); // Previne o comportamento padrão do formulário
        alert("Usuário cadastrado com sucesso!");
        console.log(name)
        console.log("Cadastro realizado com sucesso!");
        console.log("teste senha", password);
    }

    const [name, setName] = useState();
    const [password, setPassword] = useState();
    return (
        <>
        <h1>Cadastro:</h1>
        <form onSubmit={cadastrarUsuario}>
        <label>
            <div>
            Nome:
            <input type="text" 
            id="name" 
            name="name" 
            placeholder="Digite seu nome"
            onChange={(e) => setName(e.target.value)} />
            </div>
        </label>
        
        <label htmlFor="password">
            <div>
                Senha:
                <input type="password"
                id="password"
                name ="password"
                placeholder="Digite sua senha"
                onChange={(e) => setPassword(e.target.value)} />
            </div>
        </label>
        <label>
            E-mail:
            <input type="email" 
            id="email" 
            name="email" 
            placeholder="Digite seu e-mail" />
        </label>
        <div>
        <input type="submit" value="Cadastrar" />
        </div>
        </form>
        </>
    )
}



export default Form