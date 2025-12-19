'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function UsersPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage(null);

        try {
            const res = await fetch('/api/users', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email, password }),
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.error || 'Something went wrong');
            }

            setMessage({ type: 'success', text: 'User created successfully 🎉' });
            setEmail('');
            setPassword('');
        } catch (err) {
            setMessage({ type: 'error', text: err.message });
        } finally {
            setLoading(false);
        }
    };



    return (
        <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center px-4">

            {/* Create User Card */}
            <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-6 mb-8">
                <h1 className="text-2xl font-bold text-center mb-6 text-black">
                    Create User
                </h1>

                {message && (
                    <div
                        className={`mb-4 p-3 rounded text-sm ${message.type === 'success'
                                ? 'bg-green-100 text-green-700'
                                : 'bg-red-100 text-red-700'
                            }`}
                    >
                        {message.text}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-1 text-black">
                            Email
                        </label>
                        <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full border border-black rounded-lg px-3 py-2 text-black focus:outline-none focus:ring-2 focus:ring-black"
                            placeholder="user@example.com"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1 text-black">
                            Password
                        </label>
                        <input
                            type="password"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full border border-black rounded-lg px-3 py-2 text-black focus:outline-none focus:ring-2 focus:ring-black"
                            placeholder="••••••••"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-black text-white py-2 rounded-lg hover:bg-gray-800 transition disabled:opacity-60"
                    >
                        {loading ? 'Creating...' : 'Create User'}
                    </button>
                </form>
            </div>

         
               <Link
                 href="/allusers"
                 className="text-black mt-4 underline hover:tex
         t-gray-600"
               >
               All users
               </Link>

        </div>
    );

}
