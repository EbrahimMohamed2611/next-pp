import React from "react";
interface userResponse {
  users: User[];
  total: number;
}
interface User {
  id: number;
  firstName: string;
  lastName: string;
  username: string;
  birthDate: string;
  email: string;
  image: string;
}

const UsersPage = async () => {
  const response = await fetch("https://dummyjson.com/users");
  const { users, total }: userResponse = await response.json();
  return (
    <div>
      <div className="overflow-x-auto">
        <table className="table table-xs">
          <thead>
            <tr>
              <th>Id</th>
              <th>Image</th>
              <th>FirstName</th>
              <th>LastName</th>
              <th>Username</th>
              <th>email</th>
              <th>BirthDate</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <th>{user.id}</th>
                <td>
                  <div className="avatar">
                    <div className="mask mask-squircle h-12 w-12">
                      <img src={user.image} alt={user.username} />
                    </div>
                  </div>
                </td>
                <td>{user.firstName}</td>
                <td>{user.lastName}</td>
                <td>{user.username}</td>
                <td>{user.email}</td>
                <td className="badge badge-ghost">{user.birthDate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UsersPage;
