/* src/components/UserList.js */
import React from 'react';

const UserList = ({ users }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <table className="w-full">
        <thead className="bg-gray-100 border-b">
          <tr>
            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Username</th>
            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Email</th>
            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Role</th>
            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Joined</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id} className="border-b hover:bg-gray-50 transition" data-testid={`user-row-${user.id}`}>
              <td className="px-6 py-4 text-gray-800">{user.username}</td>
              <td className="px-6 py-4 text-gray-600">{user.email}</td>
              <td className="px-6 py-4">
                <span
                  className={`px-3 py-1 rounded text-xs font-semibold ${
                    user.is_admin
                      ? 'bg-blue-100 text-blue-800'
                      : 'bg-gray-100 text-gray-800'
                  }`}
                >
                  {user.is_admin ? 'Admin' : 'User'}
                </span>
              </td>
              <td className="px-6 py-4 text-gray-600 text-sm">
                {new Date(user.created_at).toLocaleDateString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserList;
