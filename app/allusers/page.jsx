'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function AllUsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getUserinfo = async () => {
      try {
        const res = await fetch('/api/users');
        const data = await res.json();
        setUsers(data.users || []);
      } catch (error) {
        console.error('Failed to fetch users');
      } finally {
        setLoading(false);
      }
    };

    getUserinfo();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center px-4">

      {/* Users List Card */}
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-xl font-bold text-black mb-4 text-center">
          All Users
        </h2>

        {loading ? (
          <p className="text-sm text-gray-500 text-center">
            Loading users...
          </p>
        ) : users.length === 0 ? (
          <p className="text-sm text-gray-500 text-center">
            No users found
          </p>
        ) : (
          <ul className="space-y-2">
            {users.map((user) => (
              <li
                key={user.id}
                className="border border-gray-300 rounded-lg px-3 py-2 text-black text-sm"
              >
                {user.email}
              </li>
            ))}
          </ul>
        )}
      </div>

      <Link
        href="/users"
        className="text-black mt-4 underline hover:tex
t-gray-600"
      >
        Go Back
      </Link>
    </div>
  );
}