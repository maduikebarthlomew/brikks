import { useState } from 'react';
import { useRouter } from 'next/router';

export default function Login(){
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e:any){
    e.preventDefault();
    setLoading(true);
    try{
      const res = await fetch('/api/auth/login', { method: 'POST', headers: {'content-type':'application/json'}, body: JSON.stringify({ email, password })});
      const body = await res.json();
      if (res.ok) router.push('/dashboard');
      else alert(body.error || 'Login failed');
    }catch(err){
      alert('Network error');
    }
    setLoading(false);
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <form onSubmit={handleSubmit} className="w-full max-w-md card p-6">
        <h2 className="text-2xl font-bold mb-4">Sign in</h2>
        <label className="block mb-2">Email<input type="email" value={email} onChange={e=>setEmail(e.target.value)} className="w-full p-2 rounded mt-1 bg-transparent border"/></label>
        <label className="block mb-4">Password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} className="w-full p-2 rounded mt-1 bg-transparent border"/></label>
        <button disabled={loading} className="w-full py-2 bg-primary rounded">{loading ? 'Signing in...' : 'Sign in'}</button>
        <p className="mt-4 text-sm opacity-80">Forgot password? <a href="/auth/reset" className="underline">Reset</a></p>
      </form>
    </div>
  )
}
