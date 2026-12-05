const screen = document.querySelector('#screen');
const names = ['Teman bicara', 'Konselor kampus', 'Psikolog'];
let draft = '';
let category = 0;
const button = (route, label, primary = false) =>
  `<button data-go="${route}" class="${primary ? 'primary' : ''}">${label}</button>`;
const actions = (...items) => `<div class="actions">${items.join('')}</div>`;
const step = (label, title, body) =>
  `<section class="step"><span class="label">${label}</span><h1>${title}</h1>${body}</section>`;
const views = {
  home: () => `<section class="hero"><div><span class="label">Ruang cerita untuk mahasiswa</span><h1>Ceritakan dulu. Temukan orang yang tepat.</h1><p>ASRAYA membantu kamu menyiapkan cerita dan memilih jenis bantuan manusia yang kamu cari.</p>${actions(button('consent','Mulai bercerita',true),button('needs','Lihat pilihan bantuan'))}</div><aside class="panel visual"><img src="assets/asraya-logo.png" alt=""><h2>Langkah yang bisa kamu ambil</h2><ol><li>Tulis yang ingin kamu ceritakan.</li><li>Pilih bantuan yang sesuai.</li><li>Periksa ringkasan sebelum membagikannya.</li></ol></aside></section>`,
  consent: () => step('Langkah 1 dari 4','Sebelum mulai',`<p>Gunakan cerita fiktif. Teks hanya berada di memori tab selama demo ini. ASRAYA tidak memberi diagnosis atau menyediakan konseling.</p><label class="check"><input id="agree" type="checkbox"> Saya akan memakai data contoh.</label>${actions('<button class="primary" data-go="story" disabled>Lanjut</button>',button('home','Kembali'))}`),
  story: () => step('Langkah 2 dari 4','Apa yang ingin kamu ceritakan?',`<label for="draft">Cerita contoh</label><textarea maxlength="1200" id="draft" placeholder="Misalnya, saya sulit membagi waktu antara kuliah dan organisasi."></textarea><small>Maksimal 1.200 karakter. Kamu bisa lanjut tanpa mengisi.</small>${actions(button('needs','Pilih bantuan',true),button('consent','Kembali'))}`),
  needs: () => step('Langkah 3 dari 4','Bantuan apa yang kamu cari?',`<p>Pilih jenis bantuan untuk melihat contoh rujukan.</p><div class="choices">${names.map((name,index)=>`<button class="choice" data-category="${index}" data-go="directory">${name}</button>`).join('')}</div>${actions(button(draft ? 'story' : 'home','Kembali'))}`),
  directory: () => step('Langkah 4 dari 4','Contoh rujukan',`<div class="panel"><h2>${names[category]}</h2><p>Entri simulasi. Kontak, biaya, dan jadwal tersedia setelah mitra diverifikasi.</p></div>${actions(button('review','Siapkan ringkasan',true),button('needs','Pilih bantuan lain'))}`),
  review: () => step('Ringkasan','Tinjau cerita yang ingin kamu bagikan',`<p>Ubah atau hapus bagian mana pun. Kamu bisa menyalin ringkasan untuk simulasi.</p><label for="draft">Isi ringkasan</label><textarea id="draft" maxlength="1200"></textarea>${actions('<button class="primary" id="copy">Salin ringkasan</button>',button('directory','Kembali'))}<p role="status" id="status"></p>`),
  help: () => step('Bantuan segera','Cari bantuan langsung',`<p>Jika kamu berada dalam bahaya, hubungi layanan darurat setempat atau minta orang terdekat menemanimu.</p>${actions('<a class="button primary" href="https://healing119.id/" rel="noreferrer">Buka Healing119</a>',button('home','Beranda'))}`),
  exit: () => step('Sesi selesai','Teks sesi sudah dihapus',actions(button('home','Kembali ke beranda',true)))
};
function show(route) {
  screen.innerHTML = views[route]();
  const field = document.querySelector('#draft');
  if (field) field.value = draft;
  screen.focus();
  window.scrollTo(0, 0);
}
document.addEventListener('click', async (event) => {
  const target = event.target.closest('button');
  if (!target) return;
  if (target.dataset.category !== undefined) category = Number(target.dataset.category);
  if (target.dataset.go === 'exit') { draft = ''; category = 0; }
  if (target.dataset.go) show(target.dataset.go);
  if (target.id !== 'copy') return;
  const status = document.querySelector('#status');
  if (!draft.trim()) { status.textContent = 'Isi ringkasan terlebih dahulu.'; return; }
  try {
    await navigator.clipboard.writeText(draft);
    status.textContent = 'Ringkasan disalin.';
  } catch {
    document.querySelector('#draft').select();
    status.textContent = 'Salin teks yang dipilih melalui menu perangkatmu.';
  }
});
document.addEventListener('input', ({target}) => {
  if (target.id === 'draft') draft = target.value;
  if (target.id === 'agree') document.querySelector('[data-go="story"]').disabled = !target.checked;
});
show('home');
