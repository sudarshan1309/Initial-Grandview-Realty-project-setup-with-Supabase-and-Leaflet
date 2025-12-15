"use client";
import { createClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');
    const router = useRouter();
    const supabase = createClient();

    const handleSignIn = async (e: React.FormEvent) => {
        e.preventDefault();
        setMessage('Signing in...');

        const { error } = await supabase.auth.signInWithPassword({
            email,
            password,
        });

        if (error) {
            setMessage(\`Login failed: \${error.message}\`);
    } else {
      setMessage('Login successful! Redirecting...');
      router.push('/admin/listings');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="p-8 bg-white shadow-lg rounded-lg w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center">Grandview Realty Admin Login</h2>
        <form onSubmit={handleSignIn} className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded focus:ring-red-500 focus:border-red-500"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded focus:ring-red-500 focus:border-red-500"
            required
          />
          <button type="submit" className="w-full bg-red-800 text-white p-3 rounded hover:bg-red-900 transition duration-150">
            Sign In
          </button>
        </form>
        {message && <p className={\`mt-4 text-center \${message.includes('failed') ? 'text-red-500' : 'text-green-500'}\`}>{message}</p>}
      </div>
    </div>
  );
}