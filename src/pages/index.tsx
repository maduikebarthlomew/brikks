import Link from 'next/link';

export default function Home(){
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6">
      <div className="max-w-3xl w-full text-center">
        <h1 className="text-4xl font-extrabold mb-2">Brikks — JSS3 Ultimate Edition</h1>
        <p className="text-lg opacity-80">Learn Smarter. Score Higher. Build Brighter.</p>
        <div className="mt-6 flex gap-4 justify-center">
          <Link href="/auth/signup"><a className="px-4 py-2 bg-primary rounded">Get started</a></Link>
          <Link href="/dashboard"><a className="px-4 py-2 border border-white/10 rounded">View demo dashboard</a></Link>
        </div>
        <div className="mt-10 card p-6">
          <h2 className="text-2xl">Core features</h2>
          <ul className="mt-4 text-left list-disc ml-6 opacity-90">
            <li>CBT Practice & Mock Exams</li>
            <li>AI Tutor & Question Generation</li>
            <li>Performance Analytics & Study Plans</li>
            <li>Gamification: XP, Levels, Leaderboards</li>
          </ul>
        </div>
      </div>
    </main>
  )
}
