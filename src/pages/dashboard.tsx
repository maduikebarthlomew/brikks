// Simple Dashboard demo showing key metrics and navigation
import Link from 'next/link';

export default function Dashboard(){
  // In real app, fetch user metrics from API
  const metrics = {
    streak: 7,
    xp: 1240,
    testsTaken: 18,
    avgScore: 72
  }

  return (
    <div className="min-h-screen p-6">
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Welcome to Brikks</h1>
        <nav className="flex gap-4">
          <Link href="/subjects"><a>Subjects</a></Link>
          <Link href="/mock"><a>Mock Exam</a></Link>
          <Link href="/admin"><a>Admin</a></Link>
        </nav>
      </header>

      <section className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="card p-4">
          <h3 className="text-sm opacity-80">Learning streak</h3>
          <p className="text-3xl font-bold">{metrics.streak} days</p>
        </div>
        <div className="card p-4">
          <h3 className="text-sm opacity-80">XP Points</h3>
          <p className="text-3xl font-bold">{metrics.xp}</p>
        </div>
        <div className="card p-4">
          <h3 className="text-sm opacity-80">Tests taken</h3>
          <p className="text-3xl font-bold">{metrics.testsTaken}</p>
        </div>
      </section>

      <section className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="card p-4">
          <h3 className="text-lg">Subject performance</h3>
          <ul className="mt-2 list-disc ml-6">
            <li>Mathematics – 68%</li>
            <li>English Language – 74%</li>
            <li>Basic Science – 65%</li>
          </ul>
        </div>
        <div className="card p-4">
          <h3 className="text-lg">Recent activity</h3>
          <ul className="mt-2">
            <li>Completed practice: Mathematics (Algebra)</li>
            <li>Took mock exam: Week 3</li>
          </ul>
        </div>
      </section>

      <section className="mt-6">
        <h2 className="text-xl font-bold">Quick actions</h2>
        <div className="mt-4 flex gap-4">
          <Link href="/practice"><a className="px-4 py-2 bg-accent rounded">Start practice</a></Link>
          <Link href="/subjects"><a className="px-4 py-2 border rounded">Browse subjects</a></Link>
        </div>
      </section>
    </div>
  )
}
