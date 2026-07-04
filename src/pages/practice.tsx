import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';

type Q = { id: string; question_text: string; options: string[] };

export default function Practice(){
  const router = useRouter();
  const { subject, topic } = router.query;
  const [questions, setQuestions] = useState<Q[]>([]);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number,number>>({});
  const [loading, setLoading] = useState(false);

  useEffect(()=>{
    async function load(){
      setLoading(true);
      try{
        const res = await fetch('/api/practice/start', { method: 'POST', headers: {'content-type':'application/json'}, body: JSON.stringify({ subject, topic, count: 10 }) });
        const body = await res.json();
        setQuestions(body.questions || []);
      }catch(err){
        console.error(err);
      }
      setLoading(false);
    }
    load();
  },[subject,topic]);

  function choose(optIndex:number){
    setAnswers(a=>({ ...a, [index]: optIndex }));
  }

  async function submit(){
    // transform answers into array of { question_id, selected_index }
    const payload = Object.entries(answers).map(([k,v])=>({ question_id: questions[Number(k)].id, selected_index: v }));
    const user_id = undefined; // in a full app get from session
    const res = await fetch('/api/practice/submit', { method: 'POST', headers: {'content-type':'application/json'}, body: JSON.stringify({ user_id, answers: payload, duration_seconds: 0, subject_id: subject }) });
    const body = await res.json();
    alert(`Score: ${body.score}%`);
    router.push('/dashboard');
  }

  if (loading) return <div className="min-h-screen p-6">Loading questions...</div>;
  if (!questions.length) return <div className="min-h-screen p-6">No questions available.</div>;

  return (
    <div className="min-h-screen p-6">
      <h1 className="text-xl font-bold">Practice: {topic || subject}</h1>
      <div className="mt-6 card p-6">
        <p className="mb-4">{questions[index].question_text}</p>
        <div className="grid gap-2">
          {questions[index].options.map((o,ii)=> (
            <button key={ii} onClick={()=>choose(ii)} className={`p-3 text-left border rounded ${answers[index]===ii ? 'bg-primary' : ''}`}>{o}</button>
          ))}
        </div>
        <div className="mt-4 flex justify-between">
          <div>Question {index+1} / {questions.length}</div>
          <div className="flex gap-2">
            {index > 0 && <button onClick={()=>setIndex(index-1)} className="px-3 py-1 border rounded">Prev</button>}
            {index < questions.length - 1 && <button onClick={()=>setIndex(index+1)} className="px-3 py-1 bg-accent rounded">Next</button>}
            {index === questions.length -1 && <button onClick={submit} className="px-3 py-1 bg-primary rounded">Submit</button>}
          </div>
        </div>
      </div>
    </div>
  );
}
