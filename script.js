/* ===== Dados: para cadastrar nova planta, basta adicionar um objeto aqui ===== */
const PLANTAS = [
  { id:1, nome:'Cidreira', cientifico:'Erva-Cidreira (Lippia alba)', populares:'Erva-cidreira, falsa-melissa, carmelitana.',
    usos:'Chá (ajuda na ansiedade e no sono), melhora a digestão e alivia cólicas e gases.', cuidados:'Evitar na gravidez e amamentação', imagem:'' },
  { id:2, nome:'Hortelã', cientifico:'Hortelã (Mentha spicata)', populares:'Hortelã-comum, menta, hortelã-verde.',
    usos:'Chá para digestão, náuseas e gases; auxilia em resfriados.', cuidados:'Evitar em excesso em casos de refluxo; cautela na gravidez', imagem:'' },
  { id:3, nome:'Boldo', cientifico:'Boldo-do-Chile (Peumus boldus)', populares:'Boldo-do-chile, boldo-verdadeiro.',
    usos:'Chá para má digestão, enjoo e desconforto do fígado.', cuidados:'Não usar por longos períodos; evitar na gravidez', imagem:'' },
  { id:4, nome:'Camomila', cientifico:'Camomila (Matricaria chamomilla)', populares:'Camomila-comum, camomila-alemã, macela.',
    usos:'Chá calmante, ajuda no sono, cólicas e irritações leves.', cuidados:'Cuidado se tiver alergia a plantas da família das margaridas', imagem:'' },
  { id:5, nome:'Babosa', cientifico:'Babosa (Aloe vera)', populares:'Aloe, aloé, erva-babosa.',
    usos:'Gel para queimaduras leves, hidratação e cicatrização da pele.', cuidados:'Uso externo; não ingerir sem orientação', imagem:'' },
  { id:6, nome:'Capim-santo', cientifico:'Capim-santo (Cymbopogon citratus)', populares:'Capim-limão, capim-cidreira, capim-cheiroso.',
    usos:'Chá calmante, auxilia na digestão e no relaxamento.', cuidados:'Evitar na gravidez; moderar o consumo', imagem:'' },
  { id:7, nome:'Erva-doce', cientifico:'Erva-doce (Pimpinella anisum)', populares:'Anis, anis-verde, pimpinela.',
    usos:'Chá para gases, cólicas e digestão.', cuidados:'Evitar em excesso; cautela na gravidez', imagem:'' },
  { id:8, nome:'Alecrim', cientifico:'Alecrim (Salvia rosmarinus)', populares:'Alecrim-de-jardim, rosmarinho.',
    usos:'Chá estimulante, auxilia na digestão e na circulação.', cuidados:'Evitar na gravidez e em casos de pressão alta', imagem:'' }
];

/* Vasinho SVG padrão (usado quando a planta não tem imagem) */
const potSVG = (i) => {
  const c = ['#3f9a55','#4aa860','#35904d'][i % 3];
  const s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 70"><g fill="${c}"><path d="M26 40C14 36 8 26 10 12c14 2 20 12 16 28Z"/><path d="M26 40c12-4 18-14 16-28-14 2-20 12-16 28Z" fill="#58b96c"/><path d="M26 40C22 28 22 16 26 4c4 12 4 24 0 36Z"/></g><path d="M12 42h28l-3 22a3 3 0 0 1-3 3H18a3 3 0 0 1-3-3Z" fill="#b8693c"/><rect x="10" y="39" width="32" height="6" rx="2" fill="#cf7e4c"/></svg>`;
  return 'data:image/svg+xml,' + encodeURIComponent(s);
};

const $ = (s) => document.querySelector(s);
const home = $('#home'), vitrine = $('#vitrine'), grid = $('#grid');
const sheet = $('#sheet'), overlay = $('#overlay');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
let wiggleTL, wiggleTimer, sheetOpen = false;

/* Monta a vitrine a partir dos dados */
PLANTAS.forEach((p, i) => {
  const b = document.createElement('button');
  b.className = 'plant-card'; b.type = 'button'; b.dataset.id = p.id;
  b.innerHTML = `<img src="${p.imagem || potSVG(i)}" alt="" loading="lazy" decoding="async" width="52" height="70"><span>${p.nome}</span>`;
  grid.appendChild(b);
});
const cards = () => gsap.utils.toArray('.plant-card');

/* 1. Transição Tela 1 -> Tela 2 */
$('#btn-start').addEventListener('click', (e) => {
  e.currentTarget.disabled = true;
  vitrine.hidden = false;
  gsap.set(cards(), { autoAlpha: 0, y: 40, scale: .9 });
  gsap.set('.vt-title', { autoAlpha: 0, y: -16 });
  gsap.timeline({ defaults: { ease: 'power2.out' } })
    .to(home, { autoAlpha: 0, scale: 1.06, duration: .6, ease: 'power2.in', onComplete: () => (home.hidden = true) })
    .to('.vt-title', { autoAlpha: 1, y: 0, duration: .5 }, '-=.2')
    .to(cards(), { autoAlpha: 1, y: 0, scale: 1, duration: .55, stagger: .08, ease: 'back.out(1.5)' }, '-=.25')
    .add(startWiggle);
});

/* 2. Chamada para toque: pulso/wiggle periódico + efeito de clique */
function startWiggle() {
  if (reduce) return;
  const run = () => {
    if (sheetOpen) return;
    wiggleTL = gsap.timeline()
      .to(cards(), { rotation: 2.5, scale: 1.04, duration: .09, stagger: { each: .05, from: 'random' }, ease: 'sine.inOut' })
      .to(cards(), { rotation: -2.5, duration: .09, stagger: { each: .05, from: 'random' }, repeat: 1, yoyo: true })
      .to(cards(), { rotation: 0, scale: 1, duration: .25, ease: 'power2.out' });
  };
  clearInterval(wiggleTimer);
  wiggleTimer = setInterval(run, 4500);
}
grid.addEventListener('pointerdown', (e) => {
  const c = e.target.closest('.plant-card'); if (!c) return;
  gsap.to(c, { scale: .92, duration: .12, overwrite: 'auto' });
});
['pointerup', 'pointerleave', 'pointercancel'].forEach((ev) =>
  grid.addEventListener(ev, (e) => {
    const c = e.target.closest('.plant-card'); if (c) gsap.to(c, { scale: 1, rotation: 0, duration: .25, ease: 'back.out(2)', overwrite: 'auto' });
  }, true));

/* 3. Modal de detalhes */
grid.addEventListener('click', (e) => {
  const c = e.target.closest('.plant-card'); if (!c) return;
  const p = PLANTAS.find((x) => x.id === +c.dataset.id);
  const m = p.cientifico.match(/^(.*?)\s*\((.*)\)$/);
  $('#d-title').textContent = p.nome;
  $('#d-nome').textContent = m ? m[1] : p.cientifico;
  $('#d-cient').textContent = m ? `(${m[2]})` : '';
  $('#d-pop').textContent = p.populares;
  $('#d-usos').textContent = p.usos;
  $('#d-cuidados').textContent = p.cuidados;
  openSheet();
});

function openSheet() {
  sheetOpen = true; wiggleTL && wiggleTL.kill();
  gsap.set(cards(), { rotation: 0, scale: 1 });
  overlay.hidden = sheet.hidden = false;
  gsap.fromTo(overlay, { autoAlpha: 0 }, { autoAlpha: 1, duration: .35 });
  gsap.fromTo(sheet, { yPercent: 110, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: .6, ease: 'power3.out' });
  gsap.from('#sheet > *:not(.btn-close)', { y: 14, autoAlpha: 0, duration: .4, stagger: .05, delay: .25, ease: 'power2.out' });
  $('#btn-close').focus({ preventScroll: true });
}
function closeSheet() {
  if (!sheetOpen) return; sheetOpen = false;
  gsap.to(sheet, { yPercent: 110, autoAlpha: 0, duration: .45, ease: 'power3.in', onComplete: () => (sheet.hidden = true) });
  gsap.to(overlay, { autoAlpha: 0, duration: .4, onComplete: () => (overlay.hidden = true) });
}
$('#btn-close').addEventListener('click', closeSheet);
overlay.addEventListener('click', closeSheet);
addEventListener('keydown', (e) => e.key === 'Escape' && closeSheet());
