import React, { useEffect, useState } from "react";

export default function Users() {
  const [users, setUsers] = useState(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []); // [] = run once

  return (
    <div>
      {users
        ? users.map((user) => <div key={user.id}>{user.name}</div>)
        : "Loading..."}
    </div>
  );
}
