const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./pdf-eyes-B2KH3tat.js","./rolldown-runtime-DUjHZjTj.js"])))=>i.map(i=>d[i]);
import{I as e,y as t}from"./manuscript-BbvX5Ih6.js";import{a as n,g as r,i,m as a,u as o}from"./model-Ck0X52ZL.js";import{n as s,t as c}from"./preload-helper-D1FtH83G.js";import{c as l,n as u,r as d}from"./builtins-Pq0qyFaX.js";var f=(e,t)=>e.length>=t.length&&[...t].every((t,n)=>e[n]===t.charCodeAt(0)),p=e=>f(e,`PK`),m=(e,t,n=!1)=>new TextDecoder(t,{fatal:n}).decode(e);function ee(e){let t=e=>({text:``,problem:e}),n=`Save it as a PDF, a Word document (.docx), plain text or Markdown, then add it again.`,r;if(p(e))return t(`StoryTree can’t read this kind of document. ${n}`);if(f(e,`ÐÏà`))return t(`This is an older Word file. Open it in Word, save it as .docx, then add it again.`);if(f(e,`{\\rtf`))return t(`StoryTree can’t read rich text files yet. ${n}`);if(e[0]===255&&e[1]===254)r=m(e,`utf-16le`);else if(e[0]===254&&e[1]===255)r=m(e,`utf-16be`);else if(e.includes(0))return t(`This doesn’t look like a text file. ${n}`);else try{r=m(e,`utf-8`,!0)}catch{let n=e.filter(e=>e>32);if(n.filter(e=>e>=128).length>n.length*.4)return t(`This file uses an older text encoding that StoryTree can’t read. Open it in the program it was written in, save it with the encoding UTF-8, then add it again.`);r=m(e,`windows-1252`)}return r.trim()?{text:r,problem:``}:t(`This file is empty.`)}var te=e=>e.match(/[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu)?.length??0,ne=5e3,h=1e4,re=[/\n(?=#{1,6} |chapter\b|part\b|act\b|scene\b)/gi,/\n[ \t]*(?:\*[ \t]*){3,}\r?\n|\n[ \t]*-{3,}[ \t]*\r?\n/g,/\n[ \t]*\r?\n/g,/\n/g,/[.!?…]["”’)]*\s/g,/\s/g];function ie(e){let t=[],n=0;for(;e.length-n>h;){let r=n+ae(e.slice(n,n+h));t.push({start:n,end:r}),n=r}return t.push({start:n,end:e.length}),t}function ae(e){for(let t of re){let n=0;for(let r of e.matchAll(t)){let e=r.index+r[0].length;e>=ne&&(n=e)}if(n)return n}let t=e.charCodeAt(9999);return t>=55296&&t<=56319?9999:h}function oe(e,t){let n=0;for(let{start:t,end:r}of e){if(t!==n||r<=t)throw Error(`Passages leave a gap at character ${n}.`);n=r}if(n!==t)throw Error(`Passages stop at character ${n} of ${t}.`)}var se={"‘":`'`,"’":`'`,"“":`"`,"”":`"`,"–":`-`,"—":`-`,"…":`...`};function g(e){let t=``,n=[],r=!0,i=(e,r)=>{for(let i of e){t+=i;for(let e=0;e<i.length;e++)n.push(r)}};for(let t=0;t<e.length;t++){let n=e[t];if(/\s/.test(n))r||i(` `,t),r=!0;else if(n!==`*`&&n!==`_`&&n!=="`"){let e=n.toLowerCase();i(se[n]??(e.length===1?e:n),t),r=!1}}return{plain:t,origin:n}}function _(e,t){let n=t.trim(),r=[];if(!n)return r;for(let t=e.indexOf(n);t>=0;t=e.indexOf(n,t+n.length))r.push({start:t,end:t+n.length});return r}function v(e,t){let n=g(t).plain;if(!n.trim())return[];let{plain:r,origin:i}=g(e);return _(r,n).map(({start:e,end:t})=>({start:i[e],end:i[t-1]+1}))}var y=/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/gu,b=30,ce=15,le=5,ue=1.5,de=({text:e})=>e.length+(e.match(y)?.length??0),x=/^(?:\d{1,3}|[a-z]|[ivx]{2,4})[.)]\s/i,S=/[.!?…—][”’"'»」]$/,C=/^[“‘"'«「]/,w=/[.!?…:]["”’'»)\]]*$/,T=.8,E=(e,t,n)=>e.right+e.size*.6+t.lead>n,D=e=>e.toSorted((e,t)=>e-t)[e.length>>1],O=(e,t)=>(t.base-e.base)/Math.max(e.size,t.size);function et(e){let t=rt(e),n=t.flat(),r=F(n),i=j(n),a=M(t,i),o=nt(n),s=n.some((e,t)=>t>0&&o.has(k(n[t-1].text,e.text).join(``))),c=(e,t)=>de(e)>=(i(e).reached>=le?ce:b)&&!t.bullet&&!x.test(t.text)&&!(S.test(e.text)&&C.test(t.text))&&E(e,t,i(e).at)&&(a(e)?t.left<e.left-T*e.size:t.left<e.left+T*e.size||x.test(e.text)),l=D(t.flatMap(e=>e.slice(1).flatMap((t,n)=>{let i=e[n];return!r(i)&&!r(t)&&O(i,t)>.5&&c(i,t)?[O(i,t)]:[]})))??ue,u=(e,t,n)=>{let i=n&&t.base>e.base,[o,s]=[r(e),r(t)];if(o||s)return o&&s&&i&&O(e,t)<1.7&&Math.abs(e.size-t.size)<e.size*.15?` `:`

`;if(i&&O(e,t)>l*1.25)return e.bullet&&t.bullet?`
`:`

`;if(c(e,t)&&(i||!w.test(e.text)))return tt(e.text,t.text);let u=t.bullet||!e.bullet&&!a(t)&&t.left<e.left+T*e.size;return i&&u?`
`:`

`},d=``,f=null;for(let e of t)for(let[t,n]of e.entries()){let e=f&&u(f,n,t>0);e===``&&A(f.text,n.text,o,s)&&(d=d.slice(0,-1));let i=n.bullet?`- `:e===` `||e===``?``:`#`.repeat(r(n)).replace(/#$/,`# `);d+=(e??``)+i+n.text,f=n}return d}var tt=(e,t)=>/[\p{L}\p{N}][-\u00ad]$|\S[—–]$/u.test(e)||e.at(-1).match(y)&&t[0].match(y)?``:` `,nt=e=>new Set(e.flatMap(({text:t},n)=>(e[n-1]?.text.endsWith(`-`)?t.replace(/^\p{L}+/u,``):t).replace(/\p{L}+-$/u,``).toLowerCase().match(/\p{L}+/gu)??[]));function k(e,t){let n=e.match(/(?<![-\p{L}])(\p{L}+)-$/u)?.[1]?.toLowerCase(),r=t.match(/^\p{Ll}+/u)?.[0];return n&&r?[n,r]:[``,``]}function A(e,t,n,r){if(e.endsWith(`­`))return!0;let[i,a]=k(e,t);return!!i&&(n.has(i+a)||r&&!(n.has(i)&&n.has(a)))}function j(e){let t=e=>Math.round(e.left/6),n=Map.groupBy(e,t),r=new Map;return e=>{let i=t(e);if(!r.has(i)){let t=[i-1,i,i+1].flatMap(e=>(n.get(e)??[]).map(e=>e.right)).sort((e,t)=>t-e),a=t[Math.floor(t.length/100)];r.set(i,{at:a,reached:t.filter(t=>t>a-e.size*3).length})}return r.get(i)}}function M(e,t){let n=e=>Math.round(e.left/3),r=new Map;for(let i of e)for(let[e,a]of i.slice(1).entries()){let o=i[e];if(a.base<=o.base||o.bullet||a.bullet||w.test(o.text)||!E(o,a,t(o).at))continue;let s=a.left<o.left-T*o.size?1:Math.abs(a.left-o.left)<o.size/4?-1:0;r.set(n(o),(r.get(n(o))??0)+s)}return e=>[-1,0,1].reduce((t,i)=>t+(r.get(n(e)+i)??0),0)>0}var N=1.15;function P(e){let t=new Map;for(let{size:n,text:r}of e){let e=Math.round(n*2)/2;t.set(e,(t.get(e)??0)+r.length)}return[...t].reduce((e,t)=>t[1]>e[1]?t:e,[0,0])[0]}function F(e){let t=P(e),n=e=>e.size>t*N&&!e.bullet&&e.text.length<200&&/[\p{L}\p{N}]/u.test(e.text),r=[];for(let t of e.filter(n).sort((e,t)=>t.size-e.size))!r.length||t.size<r.at(-1)[0].size*.92?r.push([t]):r.at(-1).push(t);let i=r.filter(t=>t.length>1||e.indexOf(t[0])<5).map(e=>e[0].size);return e=>n(e)?Math.min(3,Math.max(1,i.findLastIndex(t=>e.size<=t)+1)):0}var I=3,L=76,R=28,z=300,B=4;function rt(e){let t=e.flat(),n=P(t),r=t.reduce((e,t)=>Math.max(e,t.base),0),i=D(e.flatMap(e=>e.slice(1).map((t,n)=>t.base-e[n].base)).filter(e=>e>0))??0,a=new Map(t.map(e=>[e,function(e){let t=e.toLowerCase().replace(/\s\d+\s*(?:\/|of)\s*\d+$|^\d+\t|\t\d+$/,``).replace(/^\W*(?:(?:page|pg|p)\b\W*)?(?:\d+|[ivxlc]+)\W*$/,``).replace(/(?<=^\S+\s+\S+\s+\S.*|.{20})\s\d+$|^\d+\s(?=\S+\s+\S+\s+\S)/,``);return{letters:t.replace(/\P{L}+/gu,``),numbers:(t.match(/(?<!\S)\d+(?!\S)/g)??[]).join(` `)}}(e.text)])),o=e.map(e=>e.toSorted((e,t)=>e.base-t.base)),s=o.map(e=>e.toReversed()),c=o.map(e=>e.filter(e=>e.base<L).slice(0,I)),l=s.map(e=>e.filter(e=>e.base>Math.max(r-R,z)).slice(0,I)),u=(e,t,r)=>{if(e.size>n*N)return!1;let i=a.get(e),o=t=>Math.abs(t.base-e.base)<6&&a.get(t).numbers===i.numbers&&it(a.get(t).letters,i.letters);return r.slice(Math.max(0,t-B),t+B+1).filter(e=>e!==r[t]&&e.some(o)).length>=2},d=(e,t)=>Math.abs(e.base-t.base)>i*1.2||Math.abs(e.size-t.size)>Math.max(e.size,t.size)*.05,f=(e,t,n)=>{let r=n[t],i=r.findIndex(e=>!u(e,t,n));for(i<0&&(i=r.length);i>0&&e[i]&&!d(e[i-1],e[i]);)i--;return e.slice(0,i)},p=e.map((e,t)=>{let n=new Set([...f(o[t],t,c),...f(s[t],t,l)]);return e.filter(e=>!n.has(e))});return p.some(e=>e.length)?p:e}function it(e,t){if(e===t)return!0;if(Math.min(e.length,t.length)<4)return!1;let n=e=>new Set(Array.from({length:e.length-1},(t,n)=>e.slice(n,n+2))),[r,i]=[n(e),n(t)];return 2*[...r].filter(e=>i.has(e)).length/(r.size+i.size)>(e.length<40?.85:.7)}function at(e,t){let n=e.prepare(`
    SELECT p.*, coalesce(j.parent_id, j.id) AS belongs, j.change_set_id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM change_set c WHERE c.id = j.change_set_id AND c.undone = 0) AS out
    FROM proposal p JOIN import_job j ON j.id = p.job_id WHERE p.id = ?`),r=e.prepare(`SELECT document_id, start_char, end_char, exact FROM source_ref WHERE proposal_id = ? ORDER BY rowid`),i=new Map;for(let e of t){let t=n.get(e);if(!t)continue;let{belongs:a,out:o,...s}=t;i.set(e,{jobId:a,is:{...s,...o&&{job_id:a},refs:r.all(e)}})}return i}var ot=(e,t)=>e===t||Array.isArray(e)&&Array.isArray(t)&&JSON.stringify(e)===JSON.stringify(t);function st(e,t){return[...new Set([...e.keys(),...t.keys()])].flatMap(n=>{let{jobId:r}=e.get(n)??t.get(n),[i,a]=[e.get(n)?.is,t.get(n)?.is];if(!i||!a)return[{id:n,jobId:r,before:i??null,after:a??null}];let o=Object.keys(i).filter(e=>!ot(i[e],a[e])),s=(e,t=o)=>Object.fromEntries(t.map(t=>[t,e[t]]));return o.length?[{id:n,jobId:r,before:s(i,i.job_id===r?o.filter(e=>e!==`job_id`):o),after:s(a)}]:[]})}function ct(e,{id:t,jobId:n},r){if(!r)return void e.prepare(`DELETE FROM proposal WHERE id = ?`).run(t);let{id:i,refs:a,...o}=r;o.job_id&&!e.prepare(`SELECT 1 FROM import_job WHERE id = ?`).get(o.job_id)&&(o.job_id=n);let s=Object.keys(o);if(e.prepare(`SELECT 1 FROM proposal WHERE id = ?`).get(t)?s.length&&e.prepare(`UPDATE proposal SET ${s.map(e=>`${e} = ?`).join(`, `)} WHERE id = ?`).run(...Object.values(o),t):e.prepare(`INSERT INTO proposal (id, ${s.join(`, `)}) VALUES (?, ${s.map(()=>`?`).join(`, `)})`).run(t,...Object.values(o)),!a)return;e.prepare(`DELETE FROM source_ref WHERE proposal_id = ?`).run(t);let c=e.prepare(`INSERT INTO source_ref (proposal_id, document_id, start_char, end_char, exact) VALUES (?, ?, ?, ?, ?)`);for(let e of a)c.run(t,e.document_id,e.start_char,e.end_char,e.exact)}var V=[`
  CREATE TABLE project (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    description TEXT NOT NULL,
    revision INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  ) STRICT;

  CREATE TABLE category (
    project_id TEXT NOT NULL REFERENCES project(id) ON DELETE CASCADE,
    id TEXT NOT NULL,
    name TEXT NOT NULL,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL,
    PRIMARY KEY (project_id, id)
  ) STRICT;

  CREATE TABLE entry (
    project_id TEXT NOT NULL REFERENCES project(id) ON DELETE CASCADE,
    id TEXT NOT NULL,
    type TEXT NOT NULL,
    title TEXT NOT NULL,
    summary TEXT NOT NULL,
    body TEXT NOT NULL,
    status TEXT NOT NULL,
    aliases TEXT NOT NULL,
    fields TEXT NOT NULL,
    when_label TEXT NOT NULL,
    when_order REAL,
    narrative_order REAL,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL,
    PRIMARY KEY (project_id, id)
  ) STRICT;

  CREATE TABLE connection (
    project_id TEXT NOT NULL REFERENCES project(id) ON DELETE CASCADE,
    id TEXT NOT NULL,
    source_id TEXT NOT NULL,
    target_id TEXT NOT NULL,
    kind TEXT NOT NULL,
    label TEXT NOT NULL,
    status TEXT NOT NULL,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL,
    PRIMARY KEY (project_id, id),
    UNIQUE (project_id, source_id, target_id, kind),
    FOREIGN KEY (project_id, source_id) REFERENCES entry(project_id, id) DEFERRABLE INITIALLY DEFERRED,
    FOREIGN KEY (project_id, target_id) REFERENCES entry(project_id, id) DEFERRABLE INITIALLY DEFERRED
  ) STRICT;
  CREATE INDEX connection_by_target ON connection(project_id, target_id);

  CREATE TABLE placement (
    project_id TEXT NOT NULL REFERENCES project(id) ON DELETE CASCADE,
    id TEXT NOT NULL,
    canvas TEXT NOT NULL,
    entry_id TEXT NOT NULL,
    x REAL NOT NULL,
    y REAL NOT NULL,
    collapsed INTEGER NOT NULL,
    PRIMARY KEY (project_id, id),
    UNIQUE (project_id, canvas, entry_id),
    FOREIGN KEY (project_id, entry_id) REFERENCES entry(project_id, id) DEFERRABLE INITIALLY DEFERRED
  ) STRICT;

  CREATE TABLE change_set (
    seq INTEGER PRIMARY KEY AUTOINCREMENT,
    id TEXT NOT NULL UNIQUE,
    project_id TEXT NOT NULL REFERENCES project(id) ON DELETE CASCADE,
    origin TEXT NOT NULL,
    label TEXT NOT NULL,
    signature TEXT,
    undone INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  ) STRICT;
  CREATE INDEX change_set_by_project ON change_set(project_id, undone, seq);

  CREATE TABLE change (
    change_set_id TEXT NOT NULL REFERENCES change_set(id) ON DELETE CASCADE,
    position INTEGER NOT NULL,
    record TEXT NOT NULL,
    record_id TEXT NOT NULL,
    before TEXT,
    after TEXT,
    PRIMARY KEY (change_set_id, position)
  ) STRICT;
  `,`
  CREATE TABLE import_job (
    id TEXT PRIMARY KEY,
    project_id TEXT NOT NULL REFERENCES project(id) ON DELETE CASCADE,
    status TEXT NOT NULL,
    stage TEXT NOT NULL,
    model TEXT NOT NULL,
    spend_limit REAL,
    spent REAL NOT NULL DEFAULT 0,
    problem TEXT NOT NULL DEFAULT '',
    base TEXT,
    leftovers TEXT NOT NULL DEFAULT '[]',
    change_set_id TEXT,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  ) STRICT;
  CREATE INDEX import_job_by_project ON import_job(project_id, created_at);

  CREATE TABLE source_document (
    id TEXT PRIMARY KEY,
    job_id TEXT NOT NULL REFERENCES import_job(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    sha256 TEXT NOT NULL,
    original BLOB NOT NULL,
    text TEXT NOT NULL,
    words INTEGER NOT NULL,
    problem TEXT NOT NULL,
    created_at TEXT NOT NULL
  ) STRICT;
  CREATE INDEX source_document_by_job ON source_document(job_id);

  CREATE TABLE segment (
    id TEXT PRIMARY KEY,
    job_id TEXT NOT NULL REFERENCES import_job(id) ON DELETE CASCADE,
    document_id TEXT NOT NULL REFERENCES source_document(id) ON DELETE CASCADE,
    seq INTEGER NOT NULL,
    start_char INTEGER NOT NULL,
    end_char INTEGER NOT NULL,
    UNIQUE (job_id, seq)
  ) STRICT;

  CREATE TABLE import_task (
    id TEXT PRIMARY KEY,
    job_id TEXT NOT NULL REFERENCES import_job(id) ON DELETE CASCADE,
    stage TEXT NOT NULL,
    round INTEGER NOT NULL,
    seq INTEGER NOT NULL,
    input TEXT NOT NULL,
    status TEXT NOT NULL,
    attempts INTEGER NOT NULL DEFAULT 0,
    problem TEXT NOT NULL DEFAULT '',
    result TEXT,
    cost REAL NOT NULL DEFAULT 0,
    updated_at TEXT NOT NULL
  ) STRICT;
  CREATE INDEX import_task_by_job ON import_task(job_id, stage, round, seq);

  CREATE TABLE proposal (
    id TEXT PRIMARY KEY,
    job_id TEXT NOT NULL REFERENCES import_job(id) ON DELETE CASCADE,
    position INTEGER NOT NULL,
    kind TEXT NOT NULL,
    record_id TEXT NOT NULL,
    basis TEXT NOT NULL,
    reason TEXT NOT NULL,
    accepted INTEGER NOT NULL,
    data TEXT NOT NULL,
    about TEXT NOT NULL,
    maybe_same TEXT NOT NULL
  ) STRICT;
  CREATE INDEX proposal_by_job ON proposal(job_id, position);
  CREATE INDEX proposal_by_record ON proposal(record_id);

  CREATE TABLE source_ref (
    proposal_id TEXT NOT NULL REFERENCES proposal(id) ON DELETE CASCADE,
    document_id TEXT NOT NULL REFERENCES source_document(id) ON DELETE CASCADE,
    start_char INTEGER NOT NULL,
    end_char INTEGER NOT NULL,
    exact INTEGER NOT NULL,
    PRIMARY KEY (proposal_id, document_id, start_char, end_char)
  ) STRICT;
  `,`
  CREATE TABLE chapter (
    project_id TEXT NOT NULL REFERENCES project(id) ON DELETE CASCADE,
    id TEXT NOT NULL,
    title TEXT NOT NULL,
    position REAL NOT NULL,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL,
    PRIMARY KEY (project_id, id)
  ) STRICT;

  CREATE TABLE chapter_text (
    project_id TEXT NOT NULL REFERENCES project(id) ON DELETE CASCADE,
    chapter_id TEXT NOT NULL,
    content TEXT NOT NULL,
    words INTEGER NOT NULL,
    revision INTEGER NOT NULL,
    updated_at TEXT NOT NULL,
    PRIMARY KEY (project_id, chapter_id)
  ) STRICT;

  CREATE TABLE chapter_version (
    id INTEGER PRIMARY KEY,
    project_id TEXT NOT NULL REFERENCES project(id) ON DELETE CASCADE,
    chapter_id TEXT NOT NULL,
    content TEXT NOT NULL,
    words INTEGER NOT NULL,
    saved_at TEXT NOT NULL
  ) STRICT;
  CREATE INDEX chapter_version_by_chapter ON chapter_version(project_id, chapter_id, saved_at);

  CREATE TABLE ai_use (
    id INTEGER PRIMARY KEY,
    project_id TEXT NOT NULL REFERENCES project(id) ON DELETE CASCADE,
    model TEXT NOT NULL,
    cost REAL NOT NULL,
    created_at TEXT NOT NULL
  ) STRICT;
  CREATE INDEX ai_use_by_project ON ai_use(project_id, created_at);
  `,`
  ALTER TABLE chapter_version ADD COLUMN kept INTEGER NOT NULL DEFAULT 0;
  DROP INDEX ai_use_by_project;
  ALTER TABLE ai_use DROP COLUMN project_id;
  `,`
  ALTER TABLE source_document ADD COLUMN rank TEXT NOT NULL DEFAULT 'normal';
  ALTER TABLE source_document ADD COLUMN guidance TEXT NOT NULL DEFAULT '';

  CREATE TABLE talk (
    id TEXT PRIMARY KEY,
    project_id TEXT NOT NULL REFERENCES project(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    about TEXT NOT NULL,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  ) STRICT;
  CREATE INDEX talk_by_project ON talk(project_id, updated_at);

  CREATE TABLE turn (
    id TEXT PRIMARY KEY,
    talk_id TEXT NOT NULL REFERENCES talk(id) ON DELETE CASCADE,
    seq INTEGER NOT NULL,
    errand TEXT NOT NULL,
    ask TEXT NOT NULL,
    model TEXT NOT NULL,
    status TEXT NOT NULL,
    message TEXT NOT NULL DEFAULT '',
    options TEXT NOT NULL DEFAULT '[]',
    moves TEXT NOT NULL DEFAULT '[]',
    problem TEXT NOT NULL DEFAULT '',
    cost REAL NOT NULL DEFAULT 0,
    change_set_id TEXT,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL,
    UNIQUE (talk_id, seq)
  ) STRICT;

  -- The writer's words behind something Claude changed or added outside a notes import.
  CREATE TABLE turn_ref (
    turn_id TEXT NOT NULL REFERENCES turn(id) ON DELETE CASCADE,
    record_id TEXT NOT NULL,
    document_id TEXT NOT NULL REFERENCES source_document(id) ON DELETE CASCADE,
    start_char INTEGER NOT NULL,
    end_char INTEGER NOT NULL,
    PRIMARY KEY (turn_id, record_id, document_id, start_char)
  ) STRICT;
  CREATE INDEX turn_ref_by_record ON turn_ref(record_id);
  `,`
  ALTER TABLE turn ADD COLUMN part INTEGER NOT NULL DEFAULT 0;
  ALTER TABLE turn ADD COLUMN parts INTEGER NOT NULL DEFAULT 1;
  ALTER TABLE ai_use ADD COLUMN unasked INTEGER NOT NULL DEFAULT 0;
  `,`
  CREATE TABLE source_page (
    document_id TEXT NOT NULL REFERENCES source_document(id) ON DELETE CASCADE,
    page INTEGER NOT NULL,
    lines TEXT,
    unclear INTEGER NOT NULL DEFAULT 0,
    PRIMARY KEY (document_id, page)
  ) STRICT;

  -- Numbers of the pages with writing on them that couldn't be made out.
  ALTER TABLE source_document ADD COLUMN unclear TEXT NOT NULL DEFAULT '[]';

  -- Files as they came. A scanned book takes up so much that SQLite would be slow to find anything stored behind it.
  CREATE TABLE source_original (
    document_id TEXT PRIMARY KEY REFERENCES source_document(id) ON DELETE CASCADE,
    bytes BLOB NOT NULL
  ) STRICT;
  INSERT INTO source_original (document_id, bytes) SELECT id, original FROM source_document;
  ALTER TABLE source_document DROP COLUMN original;
  `,`
  ALTER TABLE import_job ADD COLUMN parent_id TEXT REFERENCES import_job(id) ON DELETE CASCADE;
  CREATE INDEX import_job_by_parent ON import_job(parent_id);
  -- On whose page it was added, if the writer was going through one.
  ALTER TABLE import_job ADD COLUMN about TEXT NOT NULL DEFAULT '';

  -- Whose words each suggestion rests on, and when the writer last said them. Worked out once, because it takes reading the files.
  ALTER TABLE import_job ADD COLUMN voiced INTEGER NOT NULL DEFAULT 0;
  ALTER TABLE proposal ADD COLUMN voice TEXT NOT NULL DEFAULT 'yours';
  ALTER TABLE proposal ADD COLUMN taken TEXT NOT NULL DEFAULT '';
  ALTER TABLE proposal ADD COLUMN said_at TEXT NOT NULL DEFAULT '';
  ALTER TABLE proposal ADD COLUMN sure INTEGER NOT NULL DEFAULT 0;
  -- What the writer ticked (1) or unticked (0) with their own hand. Whatever they haven't touched is as it comes.
  ALTER TABLE proposal ADD COLUMN chosen INTEGER;

  -- What a step changed among suggestions, beside what it changed in the story. Undo and redo take that along.
  CREATE TABLE aside (
    change_set_id TEXT NOT NULL REFERENCES change_set(id) ON DELETE CASCADE,
    position INTEGER NOT NULL,
    job_id TEXT NOT NULL REFERENCES import_job(id) ON DELETE CASCADE,
    proposal_id TEXT NOT NULL,
    before TEXT,
    after TEXT,
    PRIMARY KEY (change_set_id, position)
  ) STRICT;
  CREATE INDEX aside_by_job ON aside(job_id);

  -- How many words the manuscript grew by on each day the writer wrote.
  CREATE TABLE writing_day (
    project_id TEXT NOT NULL REFERENCES project(id) ON DELETE CASCADE,
    day TEXT NOT NULL,
    words INTEGER NOT NULL,
    PRIMARY KEY (project_id, day)
  ) STRICT;
  `,`
  ALTER TABLE proposal ADD COLUMN apart TEXT NOT NULL DEFAULT '[]';
  `,`
  CREATE TABLE picture (
    project_id TEXT NOT NULL REFERENCES project(id) ON DELETE CASCADE,
    id TEXT NOT NULL,
    type TEXT NOT NULL,
    bytes BLOB NOT NULL,
    created_at TEXT NOT NULL,
    PRIMARY KEY (project_id, id)
  ) STRICT;
  ALTER TABLE project ADD COLUMN traits TEXT NOT NULL
    DEFAULT '[{"id":"species","name":"Species"},{"id":"age","name":"Age"},{"id":"origin","name":"Country of origin"},{"id":"period","name":"Time period"}]';
  `];function lt(e,t,n){let r=t.replace(/(\.[^./\\]*)?$/,`.before-update-${n}$1`),i=`${r}.unfinished`;try{e.prepare(`VACUUM INTO ?`).run(i),console.log(`StoryTree was updated. Before that, it saved a copy of your stories to ${r}
If it is still open in your browser, press F5 there.`)}catch(e){console.error(`StoryTree couldn’t save a copy of your stories before updating them.`,e)}}function H(e,t){if(e.isTransaction)return t();e.exec(`BEGIN IMMEDIATE`);try{let n=t();return e.exec(`COMMIT`),n}catch(t){throw e.exec(`ROLLBACK`),t}}function ut(e){e!==`:memory:`&&d(e);let t=new s(e);t.exec(`PRAGMA foreign_keys = ON; PRAGMA busy_timeout = 5000;`);let n=t.prepare(`PRAGMA user_version`).get().user_version;if(n>V.length)throw t.close(),Error(`${e} was made by a newer version of StoryTree. Update StoryTree to open it.`);n&&n<V.length&&e!==`:memory:`&&lt(t,e,n);for(let e=n;e<V.length;e++)t.exec(`BEGIN; ${V[e]} PRAGMA user_version = ${e+1}; COMMIT;`);return t}var dt=6e5,en=400,tn=1728e5,nn=e=>`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,`0`)}-${String(e.getDate()).padStart(2,`0`)}`,rn=class{db;setAsideAt=new Map;constructor(e){this.db=e}texts(e){return this.db.prepare(`SELECT * FROM chapter_text WHERE project_id = ?`).all(e).map(e=>({chapterId:e.chapter_id,content:JSON.parse(e.content),revision:e.revision}))}save(e,n,r,i,a=!1,o=0){return H(this.db,()=>{let s=this.db.prepare(`SELECT * FROM chapter_text WHERE project_id = ? AND chapter_id = ?`).get(e,n),c=JSON.stringify(r);if(s?.content===c)return{revision:s.revision,replaced:!1};let l=t(r),u=s!==void 0&&s.revision!==i;if(s&&s.words>0){let t=a||u||l<s.words/2;(t||this.isVersionDue(e,n))&&this.setAside(e,n,s,t)}let d=(s?.revision??0)+1,f=new Date().toISOString();return this.db.prepare(`INSERT INTO chapter_text (project_id, chapter_id, content, words, revision, updated_at) VALUES (?, ?, ?, ?, ?, ?)
           ON CONFLICT DO UPDATE SET content = excluded.content, words = excluded.words, revision = excluded.revision, updated_at = excluded.updated_at`).run(e,n,c,l,d,f),this.db.prepare(`UPDATE project SET updated_at = ? WHERE id = ?`).run(f,e),!a&&!u&&this.countTowardsToday(e,l-(s?.words??0)-o),{revision:d,replaced:u}})}countTowardsToday(e,t){t<=0||t>en||this.db.prepare(`INSERT INTO writing_day (project_id, day, words) VALUES (?, ?, ?) ON CONFLICT DO UPDATE SET words = words + excluded.words`).run(e,nn(new Date),t)}addVersion(e,n,r){let i={content:JSON.stringify(r),words:t(r),revision:0,updated_at:new Date().toISOString()};H(this.db,()=>this.setAside(e,n,i,!0))}versions(e,t){return this.db.prepare(`SELECT id, saved_at, words FROM chapter_version WHERE project_id = ? AND chapter_id = ? ORDER BY saved_at DESC, id DESC`).all(e,t).map(e=>({id:e.id,savedAt:e.saved_at,words:e.words}))}version(e,t){let n=this.db.prepare(`SELECT content FROM chapter_version WHERE project_id = ? AND id = ?`).get(e,t);return n?JSON.parse(n.content):null}isVersionDue(e,t){let n=this.versions(e,t)[0];return!n||Date.now()-(this.setAsideAt.get(n.id)??Date.parse(n.savedAt))>dt}setAside(e,t,{content:n,words:r,updated_at:i},a){let{id:o}=this.db.prepare(`INSERT INTO chapter_version (project_id, chapter_id, content, words, saved_at, kept) VALUES (?, ?, ?, ?, ?, ?) RETURNING id`).get(e,t,n,r,i,Number(a));this.setAsideAt.set(o,Date.now()),this.db.prepare(`DELETE FROM chapter_version WHERE project_id = ?1 AND chapter_id = ?2 AND saved_at < ?3 AND kept = 0 AND id NOT IN (
           SELECT max(id) FROM chapter_version WHERE project_id = ?1 AND chapter_id = ?2 GROUP BY date(saved_at))`).run(e,t,new Date(Date.now()-tn).toISOString())}},U=class extends Error{status;constructor(e,t){super(t),this.status=e}},an=2e4,W=new Set([`aliases`,`fields`,`traits`]),G=new Set([`collapsed`]),K=new Map;function q(e){let t=K.get(e);return t||K.set(e,t=e.replace(/[A-Z]/g,e=>`_${e.toLowerCase()}`)),t}var on=class{db;statements=new Map;manuscript;constructor(e){this.db=e,this.manuscript=new rn(e)}listProjects(){return this.sql(`
      SELECT p.*,
        (SELECT count(*) FROM entry e WHERE e.project_id = p.id) AS entry_count,
        (SELECT count(*) FROM entry e WHERE e.project_id = p.id AND e.type = 'event') AS event_count,
        (SELECT coalesce(sum(t.words), 0) FROM chapter_text t
          JOIN chapter c ON c.project_id = t.project_id AND c.id = t.chapter_id WHERE t.project_id = p.id) AS word_count
      FROM project p ORDER BY p.updated_at DESC`).all().map(e=>({...this.fromRow(`project`,e),entryCount:Number(e.entry_count),eventCount:Number(e.event_count),wordCount:Number(e.word_count)}))}createProject(e){let t=new Date().toISOString(),n=X(`project`,{...e,id:l(),createdAt:t,updatedAt:t});return this.insert(`project`,n.id,n),this.snapshot(n.id)}deleteProject(e){this.requireProject(e),this.transaction(()=>{for(let t of[`connection`,`placement`,`entry`])this.sql(`DELETE FROM ${t} WHERE project_id = ?`).run(e);this.sql(`DELETE FROM project WHERE id = ?`).run(e)})}snapshot(e){return{project:this.requireProject(e),categories:this.all(`category`,e),entries:this.all(`entry`,e),connections:this.all(`connection`,e),placements:this.all(`placement`,e),chapters:this.all(`chapter`,e),...this.history(e)}}commit(e,t,n=`user`){return this.requireProject(e),this.transaction(()=>{let r=this.undoneChapters(e),i=t.changes.flatMap(t=>this.apply(e,t)),a=t.asides??[];if(i.length||a.length||t.always){this.sql(`DELETE FROM change_set WHERE project_id = ? AND undone = 1`).run(e),r.length&&this.remember(e,`user`,r.length===1?`Remove chapter`:`Remove chapters`,null,r);let o=t.merge?cn(i,a):null;o&&this.mergeIntoPrevious(e,o,i,a)||this.remember(e,n,t.label,o,i,a),this.touch(e)}return this.result(e,i)})}undo(e){return this.replay(e,`undo`)}redo(e){return this.replay(e,`redo`)}apply(e,t){let{record:i,id:a}=t,o=this.get(i,e,a);if(t.op===`delete`){if(!o)return[];if(i===`project`)throw new U(400,`A project cannot be deleted as an edit.`);if(i===`category`&&this.sql(`SELECT 1 FROM entry WHERE project_id = ? AND type = ?`).get(e,a))throw new U(409,`This category still has entries. Move or delete them first.`);return[...i===`entry`?this.removeDependents(e,a):[],this.take(i,e,a)]}let s=new Date().toISOString(),c=`updatedAt`in n[i].shape;if(t.op===`create`){if(i===`project`||o)throw new U(409,`That ${i} already exists.`);let n=X(i,{...t.data,id:a,...c&&{createdAt:s,updatedAt:s}});return this.check(e,i,n),this.insert(i,e,n),[{record:i,id:a,before:null,after:n}]}if(!o)throw new U(404,`That ${i} no longer exists.`);let l=c?{createdAt:o.createdAt,updatedAt:o.updatedAt}:{},u=X(i,{...o,...r(t,o),id:a,...l});if(JSON.stringify(u)===JSON.stringify(o))return[];let d=c?{...u,updatedAt:s}:u;return this.check(e,i,d),this.write(i,e,d),[{record:i,id:a,before:o,after:d}]}removeDependents(e,t){let n=this.sql(`SELECT id FROM connection WHERE project_id = ?1 AND (source_id = ?2 OR target_id = ?2)`).all(e,t),r=this.sql(`SELECT id FROM placement WHERE project_id = ? AND entry_id = ?`).all(e,t);return[...n.map(t=>this.take(`connection`,e,t.id)),...r.map(t=>this.take(`placement`,e,t.id))]}take(e,t,n){let r=this.get(e,t,n),{rowid:i}=this.sql(`SELECT rowid FROM ${e} WHERE ${J(e)}`).get(t,n);return this.remove(e,t,n),{record:e,id:n,before:{...r,rowid:i},after:null}}check(e,t,n){let r=t=>{if(!this.get(`entry`,e,t))throw new U(409,`One of those entries no longer exists.`)};if(t===`entry`){let{type:t}=n;if(!a(t)&&!this.get(`category`,e,t))throw new U(409,`That category no longer exists.`)}else if(t===`connection`){let t=n;if(t.sourceId===t.targetId)throw new U(400,`An entry cannot be linked to itself.`);if(r(t.sourceId),r(t.targetId),this.sql(`SELECT 1 FROM connection WHERE project_id = ? AND source_id = ? AND target_id = ? AND kind = ? AND id <> ?`).get(e,t.sourceId,t.targetId,t.kind,t.id))throw new U(409,`Those two entries are already linked that way.`)}else t===`placement`&&r(n.entryId)}undoneChapters(e){let t=this.sql(`
      SELECT c.record_id AS id, c.after FROM change c JOIN change_set s ON s.id = c.change_set_id
        JOIN chapter_text t ON t.project_id = s.project_id AND t.chapter_id = c.record_id
      WHERE s.project_id = ? AND s.undone = 1 AND c.record = 'chapter' AND c.after IS NOT NULL AND t.words > 0
        AND NOT EXISTS (SELECT 1 FROM chapter WHERE project_id = s.project_id AND id = c.record_id)
      ORDER BY s.seq, c.position`).all(e);return[...new Map(t.map(e=>[e.id,JSON.parse(e.after)]))].map(([e,t])=>({record:`chapter`,id:e,before:t,after:null}))}remember(e,t,n,r,i,a=[]){let o=new Date().toISOString(),s=l();this.sql(`INSERT INTO change_set (id, project_id, origin, label, signature, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?)`).run(s,e,t,n,r,o,o);let c=this.sql(`INSERT INTO change (change_set_id, position, record, record_id, before, after) VALUES (?, ?, ?, ?, ?, ?)`);i.forEach((e,t)=>c.run(s,t,e.record,e.id,Y(e.before),Y(e.after)));let u=this.sql(`INSERT INTO aside (change_set_id, position, job_id, proposal_id, before, after) VALUES (?, ?, ?, ?, ?, ?)`);a.forEach((e,t)=>u.run(s,t,e.jobId,e.id,Y(e.before),Y(e.after)))}mergeIntoPrevious(e,t,n,r){let i=this.sql(`SELECT id, signature, updated_at FROM change_set WHERE project_id = ? ORDER BY seq DESC LIMIT 1`).get(e);if(i?.signature!==t||Date.now()-Date.parse(i.updated_at)>an)return!1;let a=this.sql(`UPDATE change SET after = ? WHERE change_set_id = ? AND position = ?`);n.forEach((e,t)=>a.run(Y(e.after),i.id,t));let o=this.sql(`UPDATE aside SET after = ? WHERE change_set_id = ? AND position = ?`);return r.forEach((e,t)=>o.run(Y(e.after),i.id,t)),this.sql(`UPDATE change_set SET updated_at = ? WHERE id = ?`).run(new Date().toISOString(),i.id),!0}replay(e,t){return this.requireProject(e),this.transaction(()=>{let n=this.nextSet(e,t);if(!n)return this.result(e,[]);let r=t===`undo`?`DESC`:`ASC`,i=this.sql(`SELECT record, record_id, before, after FROM change WHERE change_set_id = ? ORDER BY position ${r}`).all(n.id),a=[],o=i.map(({record:n,record_id:r,...i})=>{let o=t===`undo`?i.before:i.after;if(o===null)return this.remove(n,e,r),{record:n,id:r,before:null,after:null};let{rowid:s,...c}=JSON.parse(o),l=n===`project`?{...this.requireProject(e),...c}:c;this.write(n,e,l,s);let u={record:n,id:r,before:null,after:l};return s!==void 0&&a.push(u),u});for(let[t,n]of Map.groupBy(a,e=>e.record)){let r=this.places(t,e);for(let e of n)e.at=r.get(e.id)}let s=this.sql(`SELECT job_id, proposal_id, before, after FROM aside WHERE change_set_id = ? ORDER BY position ${r}`).all(n.id);for(let e of s){let n=t===`undo`?e.before:e.after;ct(this.db,{id:e.proposal_id,jobId:e.job_id},n===null?null:JSON.parse(n))}return this.sql(`UPDATE change_set SET undone = ?, signature = NULL WHERE id = ?`).run(+(t===`undo`),n.id),this.touch(e),this.result(e,o)})}nextSet(e,t){let[n,r]=t===`undo`?[0,`DESC`]:[1,`ASC`];return this.sql(`SELECT id, label FROM change_set WHERE project_id = ? AND undone = ${n} ORDER BY seq ${r} LIMIT 1`).get(e)}history(e){let{revision:t}=this.sql(`SELECT revision FROM project WHERE id = ?`).get(e);return{revision:t,undoLabel:this.nextSet(e,`undo`)?.label??null,redoLabel:this.nextSet(e,`redo`)?.label??null}}result(e,t){return{effects:t.map(({record:e,id:t,after:n,at:r})=>({record:e,id:t,after:n,at:r})),...this.history(e)}}touch(e){this.sql(`UPDATE project SET revision = revision + 1, updated_at = ? WHERE id = ?`).run(new Date().toISOString(),e)}latestChangeSet(e){return this.sql(`SELECT id FROM change_set WHERE project_id = ? ORDER BY seq DESC LIMIT 1`).get(e)?.id??null}addPicture(e,t){this.requireProject(e);let n=sn(t);if(!n)throw new U(400,`That isn’t a picture StoryTree can show. A JPEG or a PNG works.`);if(t.length>8e6)throw new U(400,`That picture is too large.`);let r=u(`sha256`).update(t).digest(`hex`).slice(0,32);return this.sql(`INSERT OR IGNORE INTO picture (project_id, id, type, bytes, created_at) VALUES (?, ?, ?, ?, ?)`).run(e,r,n,t,new Date().toISOString()),r}picture(e,t){let n=this.sql(`SELECT type, bytes FROM picture WHERE project_id = ? AND id = ?`).get(e,t);if(!n)throw new U(404,`That picture is no longer kept.`);return n}exportProject(e){let{project:t,categories:n,entries:r,connections:i,placements:a,chapters:o}=this.snapshot(e),s=new Set(o.map(e=>e.id)),c=this.manuscript.texts(e).filter(e=>s.has(e.chapterId)),l=new Set(r.flatMap(e=>e.fields.picture||[])),u=this.sql(`SELECT id, bytes FROM picture WHERE project_id = ?`).all(e).filter(e=>l.has(e.id));return{format:`storytree`,version:3,exportedAt:new Date().toISOString(),project:t,categories:n,entries:r,connections:i,placements:a,chapters:o,texts:c.map(({chapterId:e,content:t})=>({chapterId:e,content:t})),pictures:u.map(({id:e,bytes:t})=>({id:e,base64:Buffer.from(t).toString(`base64`)}))}}importProject(n){let r=i.safeParse(n);if(!r.success)throw new U(400,`This is not a StoryTree project file, or it is damaged.${n?.format===`storytree`?`
${e(r.error)}`:``}`);let{project:a,categories:o,entries:s,connections:c,placements:u,chapters:d,texts:f,pictures:p}=r.data,m=l();return this.transaction(()=>{this.insert(`project`,m,{...a,id:m,updatedAt:new Date().toISOString()});let e=(e,t)=>{for(let n of t){if(this.get(e,m,n.id))throw new U(400,`This file lists the same ${e} twice.`);this.check(m,e,n),this.insert(e,m,n)}};e(`category`,o),e(`entry`,s),e(`connection`,c),e(`placement`,u),e(`chapter`,d);for(let{chapterId:e,content:n}of f)this.manuscript.save(m,e,n,0,!1,t(n));for(let{base64:e}of p)this.addPicture(m,Buffer.from(e,`base64`));return this.snapshot(m)})}requireProject(e){let t=this.get(`project`,e,e);if(!t)throw new U(404,`That project does not exist.`);return t}get(e,t,n){let r=this.sql(`SELECT * FROM ${e} WHERE ${J(e)}`).get(t,n);return r?this.fromRow(e,r):null}all(e,t){return this.sql(`SELECT * FROM ${e} WHERE project_id = ? ORDER BY rowid`).all(t).map(t=>this.fromRow(e,t))}places(e,t){let n=this.sql(`SELECT id FROM ${e} WHERE project_id = ? ORDER BY rowid`).all(t);return new Map(n.map(({id:e},t)=>[e,t]))}insert(e,t,n,r){let i=this.toRow(e,t,n);r!==void 0&&!this.sql(`SELECT 1 FROM ${e} WHERE rowid = ?`).get(r)&&(i.rowid=r);let a=Object.keys(i);this.sql(`INSERT INTO ${e} (${a.join(`, `)}) VALUES (${a.map(()=>`?`).join(`, `)})`).run(...Object.values(i))}write(e,t,n,r){if(!this.get(e,t,n.id))return this.insert(e,t,n,r);let i=this.toRow(e,t,n),a=Object.keys(i).map(e=>`${e} = ?`);this.sql(`UPDATE ${e} SET ${a.join(`, `)} WHERE ${J(e)}`).run(...Object.values(i),t,n.id)}remove(e,t,n){this.sql(`DELETE FROM ${e} WHERE ${J(e)}`).run(t,n)}toRow(e,t,r){let i=e===`project`?{}:{project_id:t};for(let t of Object.keys(n[e].shape)){let e=r[t];i[q(t)]=W.has(t)?JSON.stringify(e):G.has(t)?Number(e):e}return i}fromRow(e,t){let r={};for(let i of Object.keys(n[e].shape)){let e=t[q(i)];r[i]=W.has(i)?JSON.parse(e):G.has(i)?!!e:e}return r}sql(e){let t=this.statements.get(e);return t||this.statements.set(e,t=this.db.prepare(e)),t}transaction(e){return H(this.db,e)}},J=e=>e===`project`?`id = ? AND id = ?`:`project_id = ? AND id = ?`;function sn(e){let t=(t,n)=>[...n].every((n,r)=>e[t+r]===n.charCodeAt(0));return t(0,`ÿØÿ`)?`image/jpeg`:t(0,`PNG`)?`image/png`:t(0,`RIFF`)&&t(8,`WEBP`)?`image/webp`:t(0,`GIF8`)?`image/gif`:null}var Y=e=>e===null?null:JSON.stringify(e);function X(t,r){let i=n[t].safeParse(r);if(!i.success)throw new U(400,e(i.error));return i.data}function cn(e,t){return[...e,...t].some(e=>!e.before||!e.after)?null:JSON.stringify(e.map(({record:e,id:t,before:n,after:r})=>[e,t,...o(n,r)]).concat(t.map(e=>[`suggestion`,e.id,...Object.keys(e.after)])))}var Z=`This takes a part of the page that hasn’t been loaded yet, and it can’t be reached right now. Try again once you have a connection.`;async function Q(e){try{return await e()}catch(e){throw console.error(e),globalThis.dispatchEvent?.(new Event(`out-of-reach`)),new U(409,Z)}}var ln={locked:`This PDF is locked with a password. Save a copy without one, then add that.`,damaged:`StoryTree couldn’t open this PDF. It may be damaged. If it opens elsewhere, print it to a new PDF and add that.`},un=e=>/^[\s\ufeff\u00ef\u00bb\u00bf]*%PDF-/.test(Buffer.from(e.subarray(0,1024)).toString(`latin1`)),$=class{opened;constructor(e){this.opened=Q(()=>c(()=>import(`./pdf-eyes-B2KH3tat.js`),__vite__mapDeps([0,1]),import.meta.url)).then(({open:t})=>t(e)),this.opened.catch(()=>{})}read(e=`notes`){return this.ask(t=>t.read(e===`draft`))}see(e){return this.ask(t=>t.see(e))}async close(){await this.opened.then(e=>e.close()).catch(()=>{})}async ask(e){try{return await e(await this.opened)}catch(e){throw e instanceof U?e:(console.error(e),/\bworker\b/i.test(e.message)?new U(409,Z):new U(400,ln[e.name===`PasswordException`?`locked`:`damaged`]))}}};async function dn(e,t){let n=new $(e);try{return await t(n)}finally{await n.close()}}export{p as _,on as a,H as c,et as d,oe as f,v as g,_ as h,Q as i,st as l,ee as m,un as n,U as o,te as p,dn as r,ut as s,$ as t,at as u,ie as v};