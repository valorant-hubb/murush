const express = require('express');
const Database = require('better-sqlite3');
const path = require('path');
const app = express();
const db = new Database(process.env.DB_PATH || path.join(__dirname, 'data.sqlite'));
db.pragma('journal_mode = WAL');
db.exec(`
CREATE TABLE IF NOT EXISTS inquiries (
 id INTEGER PRIMARY KEY AUTOINCREMENT,
 name TEXT NOT NULL,
 email TEXT NOT NULL,
 message TEXT NOT NULL,
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
)`);
app.disable('x-powered-by');
app.use(express.json({limit:'12kb'}));
app.use((req,res,next)=>{res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('Referrer-Policy','strict-origin-when-cross-origin');next()});
const hits = new Map();
app.use('/api', (req,res,next)=>{const now=Date.now(),key=req.ip;const prev=hits.get(key)||{count:0,start:now};if(now-prev.start>60000){prev.count=0;prev.start=now}prev.count++;hits.set(key,prev);if(prev.count>20)return res.status(429).json({error:'Слишком много запросов. Попробуйте позже.'});next()});
app.get('/api/health',(req,res)=>res.json({ok:true,service:'binbond-api'}));
app.post('/api/inquiries',(req,res)=>{
 const {name,email,message}=req.body||{};
 if(typeof name!=='string'||name.trim().length<1||name.length>80)return res.status(400).json({error:'Проверьте имя.'});
 if(typeof email!=='string'||email.length>180||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))return res.status(400).json({error:'Проверьте электронную почту.'});
 if(typeof message!=='string'||message.trim().length<3||message.length>2000)return res.status(400).json({error:'Добавьте вопрос (до 2000 символов).'});
 const result=db.prepare('INSERT INTO inquiries(name,email,message) VALUES(?,?,?)').run(name.trim(),email.trim(),message.trim());
 res.status(201).json({ok:true,id:result.lastInsertRowid});
});
app.use(express.static(__dirname,{extensions:['html']}));
app.get('*',(req,res)=>res.sendFile(path.join(__dirname,'index.html')));
const port=Number(process.env.PORT)||3000;
app.listen(port,()=>console.log('BINBOND server listening on '+port));
