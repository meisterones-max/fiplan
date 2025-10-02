import Frase from "./Frase";
import Item from "./Item";
function List() {
  return (
    <>
      <h2>Lista de Itens</h2>
      <ul>
        <Item marca = "Ford" lancamento = {2020} />
        <Item marca = "Fiat" lancamento = {2015} /> 
        <Item marca = "Volkswagen" lancamento = {2018} />
      </ul>
    </>
  )
}
export default List;
