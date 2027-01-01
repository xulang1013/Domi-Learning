const key = 'domi-learning-v1';
const labels = {mistake:'数学学习',english:'英语学习',other:'语文学习'};
const byId = id => document.getElementById(id);
const editor = byId('editor');
const form = byId('form');
const fields = form.elements;
const januaryItems = typeof januaryNotebook === 'undefined' ? [] : januaryNotebook;
const januaryRows = januaryItems.map(item => item.row);
const ribbonId = 'math-notebook-20261201-14';
const duplicateRibbonId = 'math-notebook-20261213-37';

// Combine only the two known copies. Never drop a locally edited card or a photo.
function combineRibbon(rows) {
  const a = rows.find(r => r.id === ribbonId);
  const b = rows.find(r => r.id === duplicateRibbonId);
  if (!a || !b) return rows;
  const seed = initialMathRecords.find(r => r.id === duplicateRibbonId);
  if (!seed || a.type !== 'mistake' || a.body !== initialMathRecords.find(r => r.id === ribbonId)?.body ||
      !['title','body','practice','reason','photo','date','type'].every(k => b[k] === seed[k])) return rows;
  return rows.filter(r => r !== b).map(r => r === a ? {...a, mastered:a.mastered || b.mastered} : r);
}
let records = [];
let notebooksLoaded = false;
let filter = 'all';
let editing;
let photo;
function notice(message) {
  byId('notice').textContent = message;
  byId('notice').hidden = !message;
}
try {
  records = JSON.parse(localStorage.getItem(key) || '[]').filter(valid);
  const seedKey = key + '-math-20261201';
  if (!localStorage.getItem(seedKey)) {
    const existing = new Set(records.map(row => row.id));
    records.push(...initialMathRecords.filter(row => valid(row) && !existing.has(row.id)));
    localStorage.setItem(key, JSON.stringify(records));
    localStorage.setItem(seedKey, '1');
  }
  const mathDec8SeedKey = key + '-math-20261208';
  if (!localStorage.getItem(mathDec8SeedKey)) {
    const existing = new Set(records.map(row => row.id));
    records.push(...initialMathRecords.filter(row => row.date === '2026-12-08' && valid(row) && !existing.has(row.id)));
    localStorage.setItem(key, JSON.stringify(records));
    localStorage.setItem(mathDec8SeedKey, '1');
  }
  const mathDec13SeedKey = key + '-math-20261213';
  if (!localStorage.getItem(mathDec13SeedKey) && initialMathRecords.some(row => row.date === '2026-12-13')) {
    const existing = new Set(records.map(row => row.id));
    records.push(...initialMathRecords.filter(row => row.date === '2026-12-13' && valid(row) && !existing.has(row.id)));
    localStorage.setItem(key, JSON.stringify(records));
    localStorage.setItem(mathDec13SeedKey, '1');
  }
  const englishSeedKey = key + '-english-20261208';
  if (!localStorage.getItem(englishSeedKey)) {
    const existing = new Set(records.map(row => row.id));
    records.push(...initialEnglishRecords.filter(row => valid(row) && !existing.has(row.id)));
    localStorage.setItem(key, JSON.stringify(records));
    localStorage.setItem(englishSeedKey, '1');
  }
  const englishCleanupKey = key + '-english-cleanup-20261213';
  if (!localStorage.getItem(englishCleanupKey) && initialEnglishRecords.some(row => row.date === '2026-12-13')) {
    const canonical = new Map(initialEnglishRecords.map(row => [row.id,row]));
    const existing = new Map();
    for (const row of records) {
      if (!existing.has(row.id)) existing.set(row.id,row);
      else if (row.mastered) existing.get(row.id).mastered = true;
    }
    // Preserve local edits in a private backup before refreshing the official English content.
    localStorage.setItem(englishCleanupKey+'-backup',JSON.stringify(records.filter(r=>r.type==='english')));
    for (const [id,row] of canonical) {
      const previous=existing.get(id);
      existing.set(id,previous?{...previous,...row,mastered:previous.mastered,photo:previous.photo||row.photo}:row);
    }
    records=[...existing.values()];
    localStorage.setItem(key,JSON.stringify(records));
    localStorage.setItem(englishCleanupKey,'1');
  }
  const chineseSeedKey = key + '-chinese-20261208';
  if (!localStorage.getItem(chineseSeedKey)) {
    const existing = new Set(records.map(row => row.id));
    records.push(...initialChineseRecords.filter(row => valid(row) && !existing.has(row.id)));
    localStorage.setItem(key, JSON.stringify(records));
    localStorage.setItem(chineseSeedKey, '1');
  }
  notebooksLoaded = true;
}
catch { notice('无法读取本机记录。可尝试导入已有备份。'); }

// Seed a batch just once, including on devices that already have the older notebooks.
try {
  const batchKey = key + '-20270101';
  if (notebooksLoaded && januaryRows.length && !localStorage.getItem(batchKey)) {
    if (!januaryRows.every(valid)) throw Error();
    const ids = new Set(records.map(r => r.id));
    const signature = r => r.type + ':' + r.body.normalize('NFKC').replace(/\s/g,'');
    const texts = new Set(records.map(signature));
    const next = combineRibbon(records);
    records = [...next, ...januaryRows.filter(r => !ids.has(r.id) && !texts.has(signature(r)))];
    localStorage.setItem(key, JSON.stringify(records));
    localStorage.setItem(batchKey, '1');
  }
} catch { notice('本次新增题目未能保存到本机，请检查浏览器存储空间。'); }

function valid(row) {
  return row && ['id','title','date','body','reason','practice','photo'].every(k => typeof row[k] === 'string')
    && Object.hasOwn(labels,row.type) && typeof row.mastered === 'boolean'
    && /^\d{4}-\d{2}-\d{2}$/.test(row.date)
    && (!row.photo || /^data:image\/(png|jpeg|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(row.photo));
}
function save(next) {
  localStorage.setItem(key,JSON.stringify(next));
  records = next;
  render();
}
function node(tag,content,className) {
  const el = document.createElement(tag);
  el.textContent = content;
  if (className) el.className = className;
  return el;
}
function button(name,action,className) {
  const el = node('button',name,className);
  el.addEventListener('click',action);
  return el;
}
function reveal(label, content) {
  const details = node('details','','answer-reveal');
  details.append(node('summary',label),node('p',content));
  return details;
}
function splitPractice(value) {
  const match = /[（(]?\s*(?:参考答案|变式答案|正确答案|答案|参考)\s*[：:]/.exec(value);
  if (!match) return null;
  return [value.slice(0,match.index).trim(),value.slice(match.index+match[0].length).trim()];
}
function reviewable(row) { return row.type === 'mistake' || row.type === 'english' || row.type === 'other'; }
function render() {
  byId('total').textContent = records.length;
  byId('review').textContent = records.filter(r => reviewable(r) && !r.mastered).length;
  byId('mastered').textContent = records.filter(r => reviewable(r) && r.mastered).length;
  const query = byId('search').value.trim().toLowerCase();
  // Number each subject independently before applying search or subject filters.
  // Keep record IDs and stored review progress unchanged.
  const subjectOrder = Object.keys(labels);
  const seedOrder = new Map([...initialMathRecords, ...initialEnglishRecords, ...initialChineseRecords, ...januaryRows].map((r,i) => [r.id,i]));
  const storedOrder = new Map(records.map((r,i) => [r.id,i]));
  const ordered = [...records].sort((a,b) =>
    subjectOrder.indexOf(a.type) - subjectOrder.indexOf(b.type) ||
    a.date.localeCompare(b.date) ||
    (seedOrder.get(a.id) ?? Number.MAX_SAFE_INTEGER) - (seedOrder.get(b.id) ?? Number.MAX_SAFE_INTEGER) ||
    storedOrder.get(b.id) - storedOrder.get(a.id));
  const counts = {};
  const numbers = new Map(ordered.map(r => [r.id, counts[r.type] = (counts[r.type] || 0) + 1]));
  const shown = ordered.filter(r => (filter === 'all' || r.type === filter) &&
    [r.title,r.body,r.reason,r.practice,'第'+numbers.get(r.id)+'题'].join(' ').toLowerCase().includes(query));
  const list = byId('list');
  list.replaceChildren();
  if (!shown.length) {
    const empty = node('div','','panel empty');
    empty.append(node('p',records.length ? '没有符合条件的记录。' : '还没有网页记录，先记下今天学到的内容吧。'));
    if (!records.length) {
      empty.append(button('添加第一条记录',() => openEditor(),'primary'));
      const original = node('a','查看已有 Word 错题本');
      original.href = 'https://chatgpt.com/library?file_id=libfile_1b58b91692788191a92c761acff0b051&account_id=personal';
      original.target = '_blank';
      original.rel = 'noopener';
      const note = node('small','');
      note.append(original);
      empty.append(note);
    }
    list.append(empty);
  }
  for (const record of shown) {
    const card = node('article','');
    const status = reviewable(record) ? (record.mastered ? ' · 已掌握' : ' · 待复习') : '';
    const numberedTitle = '第'+numbers.get(record.id)+'题';
    // Keep the existing answer-safe titles for English and Chinese.
    const topic = record.type === 'mistake'
      ? record.title.replace(/^(错题|复习题)\s*\d+\s*[｜|：:、.．-]?\s*/, '')
      : /^(英语|语文)\s*\d+/.test(record.title) ? '复习练习' : record.title;
    const kind = /^复习题/.test(record.title) ? ' · 复习题' : '';
    card.append(node('div',record.date+' · '+labels[record.type]+status+kind,'meta'),node('h3',numberedTitle+'｜'+topic));
    if (record.body) card.append(node('p',record.body));
    if (record.reason) card.append(reveal('查看正确答案与解析',record.reason));
    if (record.practice) {
      const parts = splitPractice(record.practice);
      if (parts) {
        card.append(node('h4','变式练习'),node('p',parts[0]),reveal('查看变式答案',parts[1]));
      } else {
        card.append(reveal('查看变式练习（可能包含答案）',record.practice));
      }
    }
    if (record.photo) {
      const image = node('img','');
      image.src = record.photo;
      image.alt = '题目原图';
      image.loading = 'lazy';
      const original = node('details','','answer-reveal');
      original.append(node('summary','查看原作业照片（可能包含答案）'),image);
      card.append(original);
    }
    const actions = node('div','','actions');
    if (reviewable(record)) actions.append(button(record.mastered ? '改为待复习' : '标记已掌握',() => {
      try { save(records.map(r => r.id === record.id ? {...r,mastered:!r.mastered} : r)); notice('复习状态已更新。'); }
      catch { notice('保存失败，请检查浏览器存储。'); }
    }));
    actions.append(button('编辑',() => openEditor(record)),button('删除',() => {
      if (!confirm('删除这条记录？')) return;
      try { save(records.filter(r => r.id !== record.id)); notice('记录已删除。'); }
      catch { notice('删除失败，请检查浏览器存储。'); }
    }));
    card.append(actions);
    list.append(card);
  }
}
function openEditor(record) {
  editing = record;
  photo = record?.photo || '';
  form.reset();
  fields.type.value = record?.type || (filter === 'all' ? 'mistake' : filter);
  fields.date.value = record?.date || new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Shanghai'}).format(new Date());
  for (const field of ['title','body','reason','practice']) fields[field].value = record?.[field] || '';
  byId('remove-photo').hidden = !photo;
  byId('form-title').textContent = record ? '编辑记录' : '新增记录';
  byId('error').textContent = '';
  editor.showModal();
  fields.title.focus();
}
byId('cancel').onclick = () => editor.close();
byId('remove-photo').onclick = () => { photo = ''; fields.photo.value = ''; byId('remove-photo').hidden = true; };
form.addEventListener('submit',async event => {
  event.preventDefault();
  const submit = form.querySelector('button.primary');
  submit.disabled = true;
  try {
    const type = fields.type.value;
    const row = {id:editing?.id || crypto.randomUUID(),type,date:fields.date.value,title:fields.title.value.trim(),body:fields.body.value.trim(),
      reason:fields.reason.value.trim(),practice:fields.practice.value.trim(),
      photo,mastered:reviewable({type}) && Boolean(editing?.mastered)};
    const file = fields.photo.files[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) throw Error('请选择小于 2 MB 的题目图片。');
      row.photo = await new Promise((resolve,reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = () => reject(Error('图片读取失败，请重新选择。'));
        reader.readAsDataURL(file);
      });
    }
    if (!row.title) throw Error('请输入记录标题。');
    if (!valid(row)) throw Error('请检查日期或图片格式。');
    save(editing ? records.map(r => r.id === row.id ? row : r) : [row,...records]);
    editor.close();
    notice('记录已保存。');
  } catch(error) {
    byId('error').textContent = error.name === 'QuotaExceededError' ? '浏览器存储空间不足，可移除原图或换一张更小的图片。' : error.message;
  } finally { submit.disabled = false; }
});
document.querySelector('[data-add]').onclick = () => openEditor();
document.querySelectorAll('[data-filter]').forEach(el => el.onclick = () => {
  filter = el.dataset.filter;
  document.querySelectorAll('[data-filter]').forEach(b => b.setAttribute('aria-pressed',b === el));
  render();
});
byId('search').oninput = render;
const exportDialog = byId('export-dialog');
const downloadBackup = byId('download-backup');
const shareBackup = byId('share-backup');
const exportMessage = byId('export-message');
let backupUrl;
let backupFile;

byId('export').onclick = () => {
  try {
    const backup = JSON.stringify({version:1,records},null,2);
    const blob = new Blob([backup],{type:'application/json'});
    backupUrl = URL.createObjectURL(blob);
    downloadBackup.href = backupUrl;
    backupFile = typeof File === 'function' ? new File([blob],downloadBackup.download,{type:blob.type}) : null;
    shareBackup.hidden = !(backupFile && navigator.share && navigator.canShare?.({files:[backupFile]}));
    byId('export-summary').textContent = '备份包含当前浏览器的 '+records.length+' 条记录，可通过「导入」还原。';
    exportMessage.hidden = true;
    exportDialog.showModal();
  } catch {
    if (backupUrl) URL.revokeObjectURL(backupUrl);
    notice('无法生成备份，请刷新页面后重试。');
  }
};
downloadBackup.addEventListener('click',() => {
  exportMessage.textContent = '请查看浏览器的下载列表。如果页面内无法下载，可在 Safari 中打开本站后重试。';
  exportMessage.hidden = false;
});
shareBackup.onclick = async () => {
  try { await navigator.share({files:[backupFile]}); }
  catch (error) {
    if (error.name === 'AbortError') return;
    exportMessage.textContent = '无法打开分享菜单，请使用「下载备份」。';
    exportMessage.hidden = false;
  }
};
byId('close-export').onclick = () => exportDialog.close();
exportDialog.addEventListener('close',() => {
  const completedUrl = backupUrl;
  if (!completedUrl || exportDialog.open) return;
  backupUrl = undefined;
  backupFile = null;
  downloadBackup.removeAttribute('href');
  setTimeout(() => URL.revokeObjectURL(completedUrl),30000);
});
byId('import').onclick = () => byId('backup').click();
byId('backup').onchange = async event => {
  const input = event.target;
  try {
    if (!input.files.length) return;
    const data = JSON.parse(await input.files[0].text());
    if (data.version !== 1 || !Array.isArray(data.records) || !data.records.every(valid)) throw Error();
    const merged = new Map(records.map(row => [row.id,row]));
    let added = 0;
    for (const row of data.records) if (!merged.has(row.id)) { merged.set(row.id,row); added++; }
    save(combineRibbon([...merged.values()]));
    notice('已导入 '+added+' 条新记录。');
  } catch { notice('导入失败，请检查备份格式和浏览器剩余空间。'); }
  finally { input.value = ''; }
};
render();
