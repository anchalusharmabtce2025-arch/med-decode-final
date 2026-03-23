const express = require('express');
const multer = require('multer');
const axios = require('axios');
const ExcelJS = require('exceljs');
const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = process.env.PORT || 3000;
const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY;
const FRONTEND_URL = process.env.FRONTEND_URL || '*';

// ─── DATA PATHS ───────────────────────────────────────────────────────────────
// Render mounts a persistent disk at /data; fallback to local ./data for dev
const DATA_DIR = fs.existsSync('/opt/render/project/src/data')
  ? '/opt/render/project/src/data'
  : path.join(__dirname, 'data');

if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });

const DB_FILE      = path.join(DATA_DIR, 'medbuddy_db.xlsx');
const USERS_FILE   = path.join(DATA_DIR, 'users.json');
const EXPENSES_FILE= path.join(DATA_DIR, 'expenses.json');

// ─── MIDDLEWARE ───────────────────────────────────────────────────────────────
app.use(express.json({ limit: '20mb' }));

// CORS — allow Vercel frontend
app.use((req, res, next) => {
  const origin = req.headers.origin;
  const allowed = [FRONTEND_URL, 'http://localhost:5173', 'http://localhost:3000'];
  if (FRONTEND_URL === '*' || allowed.includes(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin || '*');
  }
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,OPTIONS');
  if (req.method === 'OPTIONS') return res.sendStatus(200);
  next();
});

app.use(express.static(path.join(__dirname, 'public')));

// ─── FILE UPLOAD ──────────────────────────────────────────────────────────────
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 20 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowed = [
      'application/pdf', 'image/jpeg', 'image/png', 'image/webp', 'image/gif',
      'audio/mpeg', 'audio/wav', 'audio/webm', 'audio/mp4', 'audio/ogg'
    ];
    allowed.includes(file.mimetype) ? cb(null, true) : cb(new Error('Unsupported file type'));
  }
});

// ─── USER MANAGEMENT ─────────────────────────────────────────────────────────
function loadUsers() {
  if (!fs.existsSync(USERS_FILE)) return [];
  return JSON.parse(fs.readFileSync(USERS_FILE, 'utf8'));
}
function saveUsers(users) {
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
}

app.post('/api/auth/signup', (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) return res.status(400).json({ error: 'All fields required.' });
  const users = loadUsers();
  if (users.find(u => u.email === email)) return res.status(400).json({ error: 'Email already registered.' });
  const user = { id: uuidv4(), name, email, password, createdAt: new Date().toISOString() };
  users.push(user);
  saveUsers(users);
  res.json({ id: user.id, name: user.name, email: user.email });
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  const users = loadUsers();
  const user = users.find(u => u.email === email && u.password === password);
  if (!user) return res.status(401).json({ error: 'Invalid email or password.' });
  res.json({ id: user.id, name: user.name, email: user.email });
});

// ─── XLSX DB ──────────────────────────────────────────────────────────────────
async function initDB() {
  const wb = new ExcelJS.Workbook();
  if (!fs.existsSync(DB_FILE)) {
    const ws = wb.addWorksheet('Analyses');
    ws.columns = [
      { header: 'ID',        key: 'id',        width: 38 },
      { header: 'UserID',    key: 'userId',     width: 38 },
      { header: 'Filename',  key: 'filename',   width: 30 },
      { header: 'InputType', key: 'inputType',  width: 12 },
      { header: 'Language',  key: 'language',   width: 10 },
      { header: 'Age',       key: 'age',        width: 6  },
      { header: 'Result',    key: 'result',     width: 80 },
      { header: 'CreatedAt', key: 'createdAt',  width: 24 },
    ];
    ws.getRow(1).font = { bold: true, color: { argb: 'FFFFFFFF' } };
    ws.getRow(1).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF006DC6' } };
    await wb.xlsx.writeFile(DB_FILE);
  }
  return wb;
}

async function saveToDB(record) {
  const wb = new ExcelJS.Workbook();
  if (fs.existsSync(DB_FILE)) await wb.xlsx.readFile(DB_FILE);
  else { await initDB(); await wb.xlsx.readFile(DB_FILE); }
  const ws = wb.getWorksheet('Analyses');
  ws.addRow({
    id: record.id, userId: record.userId || '',
    filename: record.filename || '', inputType: record.inputType,
    language: record.language, age: record.age || '',
    result: JSON.stringify(record.result), createdAt: record.createdAt,
  });
  await wb.xlsx.writeFile(DB_FILE);
}

async function getHistory(userId) {
  if (!fs.existsSync(DB_FILE)) return [];
  const wb = new ExcelJS.Workbook();
  await wb.xlsx.readFile(DB_FILE);
  const ws = wb.getWorksheet('Analyses');
  const rows = [];
  ws.eachRow((row, rowNumber) => {
    if (rowNumber === 1) return;
    const uid = row.getCell('UserID').value;
    if (userId && uid !== userId) return;
    rows.push({
      id: row.getCell('ID').value,
      filename: row.getCell('Filename').value,
      inputType: row.getCell('InputType').value,
      language: row.getCell('Language').value,
      age: row.getCell('Age').value,
      result: row.getCell('Result').value,
      createdAt: row.getCell('CreatedAt').value,
    });
  });
  return rows.reverse();
}

// ─── EXPENSES ─────────────────────────────────────────────────────────────────
function loadExpenses(userId) {
  if (!fs.existsSync(EXPENSES_FILE)) return [];
  const all = JSON.parse(fs.readFileSync(EXPENSES_FILE, 'utf8'));
  return all.filter(e => e.userId === userId);
}
function saveExpense(userId, expense) {
  let all = [];
  if (fs.existsSync(EXPENSES_FILE)) all = JSON.parse(fs.readFileSync(EXPENSES_FILE, 'utf8'));
  all.push({ ...expense, userId, id: uuidv4(), createdAt: new Date().toISOString() });
  fs.writeFileSync(EXPENSES_FILE, JSON.stringify(all, null, 2));
}

app.get('/api/expenses',  (req, res) => { const uid = req.query.userId; if(!uid) return res.status(400).json({error:'userId required'}); res.json(loadExpenses(uid)); });
app.post('/api/expenses', (req, res) => { const {userId,name,cost,qty} = req.body; if(!userId||!name||!cost) return res.status(400).json({error:'Missing fields'}); saveExpense(userId,{name,cost:parseFloat(cost),qty:parseInt(qty)||1}); res.json({success:true}); });

// ─── AI MODELS ────────────────────────────────────────────────────────────────
const MODELS_TO_TRY = [
  'google/gemini-2.0-flash-exp:free',
  'google/gemini-flash-1.5',
  'meta-llama/llama-3.1-8b-instruct:free',
  'mistralai/mistral-7b-instruct:free',
  'openai/gpt-4o-mini',
];

function buildPrompt(text, lang, age) {
  const langInstruction =
    lang === 'hi' ? 'Respond ENTIRELY in Hindi (Devanagari script). Keep JSON keys in English.' :
    lang === 'gu' ? 'Respond ENTIRELY in Gujarati (Gujarati script). Keep JSON keys in English.' :
    'Respond in clear, simple English.';
  const ageNote = age ? `The patient is ${age} years old. Adjust language accordingly.` : '';
  return `You are MedBuddy, a medical document simplifier. ONLY simplify what is in the document.
${langInstruction} ${ageNote}

Return ONLY valid JSON (no markdown):
{
  "one_line_summary": "string",
  "plain_diagnosis": "plain friendly explanation",
  "medications": [{ "name":"exact","dosage":"exact","timing":"e.g. 8 AM, 9 PM","timing_24":["08:00","21:00"],"days":"duration","instructions":"e.g. after food","estimated_cost_inr":0 }],
  "side_effects": [{ "medicine":"name","watch_for":"2-3 effects","call_doctor_if":"red flags" }],
  "followup": [{ "type":"test|diet|activity|appointment","item":"description" }],
  "jargon": [{ "term":"medical term","plain":"plain meaning" }],
  "doctor_instructions": ["instruction 1"],
  "refill_days": 30
}

Medical Document:
---
${text}
---`;
}

async function callOpenRouter(messages) {
  for (const model of MODELS_TO_TRY) {
    try {
      const res = await axios.post('https://openrouter.ai/api/v1/chat/completions',
        { model, messages, max_tokens: 2500, temperature: 0.1 },
        { headers: { 'Authorization': `Bearer ${OPENROUTER_API_KEY}`, 'Content-Type': 'application/json', 'HTTP-Referer': 'https://medbuddy.app', 'X-Title': 'MedBuddy' }, timeout: 60000 }
      );
      const content = res.data.choices?.[0]?.message?.content;
      if (content) { console.log(`✅ Model: ${model}`); return content; }
    } catch (err) {
      console.warn(`⚠️  ${model} failed (${err.response?.status}): ${err.message}`);
      if (err.response?.status === 401) throw new Error('Invalid OpenRouter API key');
    }
  }
  throw new Error('All models failed. Check your OPENROUTER_API_KEY.');
}

function parseAI(raw) {
  return JSON.parse(raw.trim().replace(/^```json\s*/i,'').replace(/^```\s*/i,'').replace(/\s*```$/i,''));
}

// ─── ANALYZE ──────────────────────────────────────────────────────────────────
app.post('/api/analyze', upload.single('file'), async (req, res) => {
  try {
    if (!OPENROUTER_API_KEY) return res.status(500).json({ error: 'OPENROUTER_API_KEY not configured.' });
    const { inputType, lang = 'en', age, text, userId } = req.body;
    let messages, filename = null;

    if (inputType === 'text') {
      if (!text) return res.status(400).json({ error: 'No text provided.' });
      messages = [{ role: 'user', content: buildPrompt(text, lang, age) }];
    } else if (inputType === 'pdf' || inputType === 'image' || inputType === 'medicine_photo') {
      if (!req.file) return res.status(400).json({ error: 'No file uploaded.' });
      filename = req.file.originalname;
      const b64 = req.file.buffer.toString('base64');
      const label = inputType === 'medicine_photo' ? '[Identify the medicine in this photo and extract medication info]' : '[See attached document]';
      messages = [{ role: 'user', content: [
        { type: 'text', text: buildPrompt(label, lang, age) },
        { type: 'image_url', image_url: { url: `data:${req.file.mimetype};base64,${b64}` } },
      ]}];
    } else if (inputType === 'audio_transcript') {
      if (!text) return res.status(400).json({ error: 'No transcript provided.' });
      messages = [{ role: 'user', content: buildPrompt(`TRANSCRIPT:\n${text}`, lang, age) }];
    } else {
      return res.status(400).json({ error: 'Invalid inputType.' });
    }

    const raw = await callOpenRouter(messages);
    const parsed = parseAI(raw);
    parsed.lang = lang;

    await saveToDB({ id: uuidv4(), userId: userId||null, filename, inputType, language: lang, age: age||null, result: parsed, createdAt: new Date().toISOString() });
    res.json(parsed);
  } catch (err) {
    console.error('Analyze error:', err.message);
    res.status(500).json({ error: err.message || 'Internal server error' });
  }
});

// ─── HISTORY ──────────────────────────────────────────────────────────────────
app.get('/api/history', async (req, res) => {
  try { res.json(await getHistory(req.query.userId)); }
  catch (err) { res.status(500).json({ error: 'Could not load history' }); }
});

// ─── EMERGENCY ────────────────────────────────────────────────────────────────
app.post('/api/emergency', (req, res) => {
  const { userId, contacts, message } = req.body;
  console.log(`🚨 EMERGENCY from ${userId} to: ${contacts?.join(', ')}`);
  const logFile = path.join(DATA_DIR, 'emergency_log.json');
  let logs = fs.existsSync(logFile) ? JSON.parse(fs.readFileSync(logFile)) : [];
  logs.push({ userId, contacts, message, timestamp: new Date().toISOString() });
  fs.writeFileSync(logFile, JSON.stringify(logs, null, 2));
  res.json({ success: true });
});

// ─── EXPORT & HEALTH ─────────────────────────────────────────────────────────
app.get('/api/export', async (req, res) => {
  if (!fs.existsSync(DB_FILE)) return res.status(404).json({ error: 'No data yet' });
  res.download(DB_FILE, 'medbuddy_analyses.xlsx');
});
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', version: '2.0', timestamp: new Date().toISOString() });
});

// ─── START ────────────────────────────────────────────────────────────────────
initDB().then(() => {
  app.listen(PORT, () => console.log(`🏥 MedBuddy v2.0 running on port ${PORT}`));
});
