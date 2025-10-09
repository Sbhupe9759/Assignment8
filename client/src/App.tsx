import { useState } from 'react';

type AuthState = {
  token: string | null;
  user: { id: string; email: string; name?: string | null } | null;
};

function App() {
  const [apiBase] = useState<string>(
    import.meta.env.VITE_API_BASE || 'http://localhost:4000'
  );
  const [auth, setAuth] = useState<AuthState>({ token: null, user: null });
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [mode, setMode] = useState<'login' | 'register'>('register');
  const [msg, setMsg] = useState<string>('');

  async function submit() {
    setMsg('');
    const endpoint = mode === 'register' ? '/api/auth/register' : '/api/auth/login';
    const res = await fetch(`${apiBase}${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, name: name || undefined }),
    });
    const data = await res.json();
    if (!res.ok) {
      setMsg(data.error ? JSON.stringify(data.error) : 'Request failed');
      return;
    }
    setAuth({ token: data.token, user: data.user });
    setMsg('Success');
  }

  async function fetchMe() {
    if (!auth.token) return;
    const res = await fetch(`${apiBase}/api/auth/me`, {
      headers: { Authorization: `Bearer ${auth.token}` },
    });
    const data = await res.json();
    if (!res.ok) {
      setMsg(data.error || 'Failed');
      return;
    }
    setAuth((prev) => ({ ...prev, user: data.user }));
    setMsg('Fetched profile');
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
      <div className="w-full max-w-md bg-white shadow rounded-lg p-6 space-y-4">
        <h1 className="text-2xl font-semibold text-slate-800">PrepTrade Auth</h1>
        <div className="flex gap-2">
          <button
            className={`px-3 py-1 rounded border ${
              mode === 'register' ? 'bg-slate-900 text-white' : 'bg-white'
            }`}
            onClick={() => setMode('register')}
          >
            Register
          </button>
          <button
            className={`px-3 py-1 rounded border ${
              mode === 'login' ? 'bg-slate-900 text-white' : 'bg-white'
            }`}
            onClick={() => setMode('login')}
          >
            Login
          </button>
        </div>

        <label className="block text-sm">
          <span className="text-slate-700">Email</span>
          <input
            className="mt-1 w-full border rounded px-3 py-2"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
          />
        </label>

        {mode === 'register' && (
          <label className="block text-sm">
            <span className="text-slate-700">Name</span>
            <input
              className="mt-1 w-full border rounded px-3 py-2"
              value={name}
              onChange={(e) => setName(e.target.value)}
              type="text"
            />
          </label>
        )}

        <label className="block text-sm">
          <span className="text-slate-700">Password</span>
          <input
            className="mt-1 w-full border rounded px-3 py-2"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
          />
        </label>

        <button
          className="w-full bg-slate-900 text-white py-2 rounded"
          onClick={submit}
        >
          {mode === 'register' ? 'Create account' : 'Log in'}
        </button>

        {auth.token && (
          <div className="space-y-2">
            <div className="text-sm text-slate-600 break-all">Token: {auth.token}</div>
            <button
              className="w-full border py-2 rounded"
              onClick={fetchMe}
            >
              Fetch profile (/me)
            </button>
            <pre className="text-xs bg-slate-100 p-2 rounded overflow-x-auto">
              {JSON.stringify(auth.user, null, 2)}
            </pre>
          </div>
        )}

        {msg && <div className="text-sm text-blue-700">{msg}</div>}
      </div>
    </div>
  );
}

export default App;
