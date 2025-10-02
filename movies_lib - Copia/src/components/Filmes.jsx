// import React, { useState, useEffect } from "react";
// import { useMsal } from "@azure/msal-react";
// import { loginRequest } from "../authConfig";
// import authConfig from "../authConfig";


// const siteId = "4d4d4d4d-4d4d-4d4d-4d4d-4d4d4d4d4d4d";
// const listName = "Filmes"; 

// export default function Filmes() {
//   const { instance, accounts } = useMsal();
//   const account = accounts[0];

//   const [filmes, setFilmes] = useState([]);
//   const [novoFilme, setNovoFilme] = useState({
//     Titulo: "",
//     Ano: "",
//     Genero: "",
//     Diretor: "",
//   });

  
//   const obterFilmes = async () => {
//     const token = await instance.acquireTokenSilent({
//       ...loginRequest,
//       account,
//     });

//     const res = await fetch(
//       `https://graph.microsoft.com/v1.0/sites/${siteId}/lists/${listName}/items?expand=fields`,
//       {
//         headers: {
//           Authorization: `Bearer ${token.accessToken}`,
//         },
//       }
//     );

//     const data = await res.json();
//     setFilmes(data.value.map((item) => item.fields));
//   };

  
//   const adicionarFilme = async (e) => {
//     e.preventDefault();

//     const token = await instance.acquireTokenSilent({
//       ...loginRequest,
//       account,
//     });

//     await fetch(
//       `https://graph.microsoft.com/v1.0/sites/${siteId}/lists/${listName}/items`,
//       {
//         method: "POST",
//         headers: {
//           Authorization: `Bearer ${token.accessToken}`,
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           fields: novoFilme,
//         }),
//       }
//     );

//     setNovoFilme({ Titulo: "", Ano: "", Genero: "", Diretor: "" });
//     obterFilmes(); 
//   };

//   useEffect(() => {
//     if (account) {
//       obterFilmes();
//     }
//   }, [account]);

//   return (
//     <div>
//       <h1>Lista de Filmes</h1>
//       <ul>
//         {filmes.map((filme, index) => (
//           <li key={index}>
//             {filme.Titulo} ({filme.Ano}) - {filme.Genero} - {filme.Diretor}
//           </li>
//         ))}
//       </ul>

//       <h2>Adicionar Novo Filme</h2>
//       <form onSubmit={adicionarFilme}>
//         <input
//           placeholder="Título"
//           value={novoFilme.Titulo}
//           onChange={(e) => setNovoFilme({ ...novoFilme, Titulo: e.target.value })}
//         />
//         <input
//           placeholder="Ano"
//           value={novoFilme.Ano}
//           onChange={(e) => setNovoFilme({ ...novoFilme, Ano: e.target.value })}
//         />
//         <input
//           placeholder="Gênero"
//           value={novoFilme.Genero}
//           onChange={(e) => setNovoFilme({ ...novoFilme, Genero: e.target.value })}
//         />
//         <input
//           placeholder="Diretor"
//           value={novoFilme.Diretor}
//           onChange={(e) => setNovoFilme({ ...novoFilme, Diretor: e.target.value })}
//         />
//         <button type="submit">Adicionar</button>
//       </form>
//     </div>
//   );
// }
