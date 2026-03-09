import { useEffect, useState } from 'react';
import api from '../services/api';

const UsersPage = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    api.get('/admin/users').then((res) => setUsers(res.data)).catch(() => {});
  }, []);

  return (
    <section>
      <h1>Users</h1>
      <table>
        <thead><tr><th>Name</th><th>Email</th><th>Role</th></tr></thead>
        <tbody>
          {users.map((user) => (
            <tr key={user._id}><td>{user.name}</td><td>{user.email}</td><td>{user.role}</td></tr>
          ))}
        </tbody>
      </table>
    </section>
  );
};

export default UsersPage;
