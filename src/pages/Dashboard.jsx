import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {

  const [users, setUsers] = useState([]);

  useEffect(() => {

    fetchUsers();

  }, []);

  const fetchUsers = async () => {

    try {

      const response = await axios.get(
        "http://localhost:8080/api/users"
      );

      setUsers(response.data);

    } catch (error) {

      console.error(error);

    }
  };

  return (
    <div style={{ padding: "20px" }}>

      <h2>Registered Users</h2>

      {
        users.map((user) => (

          <div
            key={user.id}
            style={{
              border: "1px solid gray",
              marginBottom: "10px",
              padding: "10px"
            }}
          >

            <h3>{user.name}</h3>

            <p>Email: {user.email}</p>

            <p>District: {user.district}</p>

            <p>Language: {user.language}</p>

          </div>

        ))
      }

    </div>
  );
}

export default Dashboard;