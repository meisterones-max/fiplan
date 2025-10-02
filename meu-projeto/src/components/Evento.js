import Button from './evento/Button'

function Evento () {

   function meuEvento() {
       console.log("Ativando meu primeiro evento");
   }    

   function segundoEvento() {
       console.log("Ativando meu segundo evento");
   }

    return (
     <>
        <p>Clique para disparar um evento</p>
        <Button event= {meuEvento} text = "Primeiro Evento" />
        <Button event= {segundoEvento} text = "Segundo Evento" />
        {/* <button onClick={meuEvento}>Ativar</button> */}
    </>
    )
}

export default Evento