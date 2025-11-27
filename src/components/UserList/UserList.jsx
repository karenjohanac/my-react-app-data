import { useState, useEffect } from "react";

const UserList = () => {
  const [users, setUsers] = useState([]); //users inicia un array vacio y setUsers es quien lo va a actualizando

  //fetch llama a la API, json() transforma ese json en formato array de JS, setUsers(data) guarda los usuarios en el estado
  //response no trae aun los datos de la api
  //data si trae los datos de los usuarios, en forma de array

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(response => response.json())
      .then(data => setUsers(data))
      .catch((error) => console.error("error fetching data", error));

  }, []);

  return (
   <div>
    <h1>Lista de usuarios</h1>
    
    <ul>
      {
        users.map( (user) => (
          <li key= {user.id} > {user.name} - {user.address.city} </li> //user.id y user.name son los datos que vienen de la API
        ))
      }
    </ul>
   </div>
  );
};

export default UserList;
