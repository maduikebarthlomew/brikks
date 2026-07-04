import { useState } from 'react';
import { useRouter } from 'next/router';

export default function SignUp(){
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e:any){
    e.preventDefault();
    setLoading(true);
    // call Supabase signup via client
    try{
      const res = await fetch('/api/auth/signup', { method: 'POST', headers: {'content-type':'application/json'}, body: JSON.stringify({ email, password })});
      const body = await res.json();
      if (res.ok) router.push('/dashboard');
      else alert(body.error || 'Signup failed');
    }catch(err){
      alert('Network error');
    }
    setLoading(false);
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <form onSubmit={handleSubmit} className="w-full max-w-md card p-6">
        <h2 className="text-2xl font-bold mb-4">Create account</h2>
        <label className="block mb-2">Email<input type="email" value={email} onChange={e=>setEmail(e.target.value)} className="w-full p-2 rounded mt-1 bg-transparent border"/></label>
        <label className="block mb-4">Password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} className="w-full p-2 rounded mt-1 bg-transparent border"/></label>
        <button disabled={loading} className="w-full py-2 bg-accent rounded">{loading ? 'Creating...' : 'Sign up'}</button>
        <p className="mt-4 text-sm opacity-80">Already have an account? <a href="/auth/login" className="underline">Log in</a></p>
      </form>
    </div>
  )
}
