import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config();

const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE || process.env.SUPABASE_SERVICE_KEY;
const SUPABASE_URL = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;

if (!SERVICE_KEY || !SUPABASE_URL) {
  console.error('Please set SUPABASE_URL and SUPABASE_SERVICE_ROLE in your environment.');
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SERVICE_KEY, { auth: { persistSession: false } });

async function run() {
  console.log('Seeding Brikks database...');

  // Subjects and topics
  const subjects = [
    'Mathematics','English Language','Basic Science','Social Studies','Business Studies','Basic Technology','Civic Education','Computer Studies','Agricultural Science','Cultural and Creative Arts'
  ];

  const subjectRows: any[] = [];

  for (const name of subjects) {
    const slug = name.toLowerCase().replace(/\s+/g,'-');
    const { data: sdata, error: sErr } = await supabase.from('subjects').upsert({ name, slug }).select();
    if (sErr) console.error('subject upsert error', sErr);
    subjectRows.push(sdata?.[0]);
  }

  // For each subject create 6 topics
  const topics: any[] = [];
  for (const subj of subjectRows) {
    for (let i = 1; i <= 6; i++) {
      const tname = `${subj.name} Topic ${i}`;
      const slug = tname.toLowerCase().replace(/\s+/g,'-');
      const { data: tdata, error: tErr } = await supabase.from('topics').upsert({ subject_id: subj.id, name: tname, slug }).select();
      if (tErr) console.error('topic upsert error', tErr);
      topics.push({ ...tdata?.[0], subject: subj });
    }
  }

  // Generate questions programmatically (approx 200 total)
  const questionsToGenerate = 200;
  const questions: any[] = [];
  for (let i = 0; i < questionsToGenerate; i++) {
    const topic = topics[i % topics.length];
    const qText = `${topic.subject.name} - ${topic.name}: Sample question ${i + 1}?`;
    const options = [
      `Option A for question ${i+1}`,
      `Option B for question ${i+1}`,
      `Option C for question ${i+1}`,
      `Option D for question ${i+1}`
    ];
    const correct = i % 4; // rotate
    const difficulty = i % 3 === 0 ? 'easy' : (i % 3 === 1 ? 'medium' : 'hard');
    const explanation = `This is a detailed explanation for question ${i+1}. It explains why option ${['A','B','C','D'][correct]} is correct.`;

    questions.push({
      subject_id: topic.subject.id,
      topic_id: topic.id,
      question_text: qText,
      options,
      correct_option: correct,
      explanation,
      difficulty,
      tags: ['sample']
    });
  }

  // Batch insert questions
  const chunkSize = 50;
  for (let i = 0; i < questions.length; i += chunkSize) {
    const chunk = questions.slice(i, i + chunkSize);
    const { error } = await supabase.from('questions').insert(chunk);
    if (error) console.error('insert questions error', error);
    else console.log(`Inserted questions ${i+1}-${i+chunk.length}`);
  }

  // Create admin user if ADMIN_EMAIL and ADMIN_PASSWORD are set
  const adminEmail = process.env.ADMIN_EMAIL;
  const adminPassword = process.env.ADMIN_PASSWORD;
  if (adminEmail && adminPassword) {
    try {
      console.log('Creating admin user:', adminEmail);
      // supabase auth admin create
      // @ts-ignore - admin API may not be typed
      const { data: adminUser, error: adminErr } = await supabase.auth.admin.createUser({
        email: adminEmail,
        password: adminPassword,
        email_confirm: true
      } as any);
      if (adminErr && adminErr.message && !adminErr.message.includes('already exists')) console.error('admin create error', adminErr);
      else console.log('Admin user created or already exists.');

      // create profile row for admin
      const { data: profileData, error: profileErr } = await supabase.from('profiles').upsert({ user_id: adminUser?.user?.id, display_name: 'Administrator', xp: 0 }).select();
      if (profileErr) console.error('profile upsert error', profileErr);
    } catch (e:any) {
      console.error('create admin error', e.message || e);
    }
  } else {
    console.log('ADMIN_EMAIL or ADMIN_PASSWORD not set; skipping admin user creation.');
  }

  console.log('Seeding complete.');
  process.exit(0);
}

run().catch(err => { console.error(err); process.exit(1); });
