(() => {
 const key = 'lap-trinh-can-ban.notes.v1';
 const read = () => { try { return JSON.parse(localStorage.getItem(key) || '{}'); } catch (_) { return {}; } };
 const write = value => localStorage.setItem(key, JSON.stringify(value));
 const message = (node, vi, en) => {
   if (typeof setCourseText === 'function') setCourseText(node, vi, en);
   else node.textContent = vi;
 };
 document.querySelectorAll('[data-note-id]').forEach(box => {
   const id = box.dataset.noteId, area = box.querySelector('textarea'), state = box.querySelector('.save-state');
   const saved = read(); area.value = saved[id] || '';
   box.querySelector('[data-save]').addEventListener('click', () => { const all=read(); all[id]=area.value; write(all); message(state, 'Đã lưu ghi chú trên trình duyệt này.', 'Notes saved in this browser.'); });
   box.querySelector('[data-clear]').addEventListener('click', () => { area.value=''; const all=read(); delete all[id]; write(all); message(state, 'Đã xóa ghi chú của bài này.', 'Notes cleared for this lesson.'); });
 });
 const download = (name, type, value) => { const a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([value],{type})); a.download=name; a.click(); setTimeout(()=>URL.revokeObjectURL(a.href),1000); };
 document.querySelectorAll('[data-export-notes]').forEach(b=>b.addEventListener('click',()=>download('ghi-chu-lap-trinh-can-ban.json','application/json;charset=utf-8',JSON.stringify(read(),null,2))));
 document.querySelectorAll('[data-import-notes]').forEach(b=>b.addEventListener('change',async()=>{try{const obj=JSON.parse(await b.files[0].text()); if(!obj||typeof obj!=='object'||Array.isArray(obj)) throw Error(); write(obj); location.reload();}catch(_){alert(document.documentElement.lang === 'en' ? 'The notes file does not match the course JSON format.' : 'File ghi chú không đúng định dạng JSON của khóa học.');}}));
})();
