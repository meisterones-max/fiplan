function Saudacao({nome}) {

   function gerarSaudacao(algumNome) { 
    return `Olá, ${algumNome}!`;

    }
   return (
    <div>
      <h1>{gerarSaudacao(nome)}</h1>

    </div>
  );
}

export default Saudacao;
// Saudacao.js