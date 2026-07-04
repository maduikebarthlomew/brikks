import { useState } from 'react';

export default function Reset(){
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  async function handle(e:any){
    e.preventDefault();
    await fetch('/api/auth/reset', { method: 'POST', headers: {'content-type':'application/json'}, body: JSON.stringify({ email })});
    setSent(true);
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <form onSubmit={handle} className="w-full max-w-md card p-6">
        <h2 className="text-2xl font-bold mb-4">Reset password</h2>
        <label className="block mb-4">Email<input type="email" value={email} onChange={e=>setEmail(e.target.value)} className="w-full p-2 rounded mt-1 bg-transparent border"/></label>
        <button className="w-full py-2 bg-primary rounded">Send reset link</button>
        {sent && <p className="mt-4">If the email exists, a reset link was sent.</p>}
      </form>
    </div>
  )
}
