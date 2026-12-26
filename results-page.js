const photos = [
  ['lift','Автовишка','Спеціальна техніка для висотних робіт'],
  ['tractor','Трактор у зимовий період','Техніка на засніженій території'],
  ['repair','Ремонтні роботи','Роботи з оздоблення стіни'],
  ['wood','Деревина після спилювання','Зібрані стовбури та гілля'],
  ['mowing','Косіння трави','Догляд за зеленою територією'],
  ['processing','Робота з деревиною','Обробка деревини за допомогою техніки'],
  ['bench','Встановлена лавка','Облаштування місця для відпочинку'],
  ['assembly','Монтаж дерев’яної конструкції','Роботи з облаштування території']
];
document.querySelector('main').innerHTML = `
  <section class="section gallery-section">
    <div class="container">
      <div class="gallery-intro">
        <a class="back-link" href="index.html">← На головну</a>
        ${label('Фото','Результати робіт')}
        <h1>Результати робіт</h1>
        <p>Фотографії техніки, благоустрою та виконаних робіт КП «БЛАГО».</p>
      </div>
      <div class="gallery-grid">
        ${photos.map(([file,title,desc],i)=>`
          <article class="gallery-card">
            <button class="photo-button" type="button" data-photo="${i}" aria-label="Відкрити фото: ${title}">
              <img src="results-images/${file}.png" alt="${title}" loading="${i<4?'eager':'lazy'}" width="260" height="260">
              <span class="photo-expand" aria-hidden="true">↗</span>
            </button>
            <div class="gallery-caption"><span class="photo-number">0${i+1}</span><h2>${title}</h2><p>${desc}</p></div>
          </article>`).join('')}
      </div>
    </div>
  </section>
  <dialog class="photo-dialog" aria-label="Перегляд фотографії">
    <div class="dialog-content">
      <button type="button" class="dialog-close" aria-label="Закрити">×</button>
      <img class="dialog-image" alt="">
      <div class="dialog-footer">
        <button type="button" class="photo-prev" aria-label="Попереднє фото">←</button>
        <div class="dialog-caption" aria-live="polite"></div>
        <button type="button" class="photo-next" aria-label="Наступне фото">→</button>
      </div>
    </div>
  </dialog>`;

document.querySelectorAll('a[href^="#"]').forEach(a=>{
  const href = a.getAttribute('href');
  if(href !== '#contacts') a.setAttribute('href','index.html'+href);
});
document.querySelector('.footer-bottom a').setAttribute('href','#top');
document.querySelectorAll('a[href="results.html"]').forEach(a=>a.setAttribute('aria-current','page'));
const dialog = document.querySelector('.photo-dialog');
let currentPhoto = 0;
function showPhoto(index) {
  currentPhoto = (index + photos.length) % photos.length;
  const [file,title] = photos[currentPhoto];
  const image = dialog.querySelector('.dialog-image');
  image.src = 'results-images/'+file+'.png';
  image.alt = title;
  dialog.querySelector('.dialog-caption').textContent = title+' · '+(currentPhoto+1)+' / '+photos.length;
}
document.querySelectorAll('[data-photo]').forEach(button=>button.addEventListener('click',()=>{
  showPhoto(Number(button.dataset.photo));
  dialog.showModal();
}));
dialog.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());
dialog.querySelector('.photo-prev').addEventListener('click',()=>showPhoto(currentPhoto-1));
dialog.querySelector('.photo-next').addEventListener('click',()=>showPhoto(currentPhoto+1));
dialog.addEventListener('click',e=>{if(e.target===dialog) dialog.close();});
dialog.addEventListener('keydown',e=>{
  if(e.key==='ArrowLeft') { e.preventDefault(); showPhoto(currentPhoto-1); }
  if(e.key==='ArrowRight') { e.preventDefault(); showPhoto(currentPhoto+1); }
});
