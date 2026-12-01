/* ===== Dados: para cadastrar nova planta, adicione um objeto aqui =====
   tipo: lanc | ovais | aloe | capim  (formato do desenho)  |  imagem: caminho opcional de foto */
const PLANTAS = [
  { id:1, nome:'Corama', cientifico:'Bryophyllum pinnatum', populares:'Coirama, folha-da-fortuna, saião, folha-grossa.',
    usos:'Uso popular em sucos e chás das folhas para gastrite e inflamações; compressas das folhas em feridas e dores locais.', cuidados:'Evitar na gravidez e usar internamente só com orientação. É tóxica para animais.', imagem:'', tipo:'ovais', cor:'#4aa860', vaso:'#b8693c' },
  { id:2, nome:'Hortelã', cientifico:'Mentha spicata', populares:'Hortelã-comum, menta, hortelã-verde.',
    usos:'Chá para digestão, náuseas e gases; auxilia em resfriados.', cuidados:'Evitar em excesso em casos de refluxo; cautela na gravidez.', imagem:'', tipo:'ovais', cor:'#58b96c', vaso:'#9a9a8c' },
  { id:3, nome:'Matruz', cientifico:'Dysphania ambrosioides', populares:'Mastruz, mentruz, erva-de-santa-maria.',
    usos:'Uso popular em chás e xaropes para tosse e vermes; compressas em machucados.', cuidados:'Tóxico em doses altas. Evitar na gravidez e em crianças; usar só com orientação.', imagem:'', tipo:'lanc', cor:'#6fb35a', vaso:'#c58b4e' },
  { id:4, nome:'Boldo', cientifico:'Plectranthus barbatus', populares:'Boldo-da-terra, boldo-brasileiro, falso-boldo.',
    usos:'Chá para má digestão, azia, enjoo e desconforto do fígado.', cuidados:'Evitar na gravidez e amamentação; não usar por longos períodos.', imagem:'', tipo:'ovais', cor:'#7fae6a', vaso:'#8b5a3c' },
  { id:5, nome:'Babosa', cientifico:'Aloe vera', populares:'Aloe, aloé, erva-babosa.',
    usos:'Gel para queimaduras leves, hidratação e cicatrização da pele.', cuidados:'Uso externo. Não ingerir sem orientação; evitar na gravidez.', imagem:'', tipo:'aloe', cor:'#3f9a7a', vaso:'#2b2f33' },
  { id:6, nome:'Capim-santo', cientifico:'Cymbopogon citratus', populares:'Capim-limão, capim-cidreira, capim-cheiroso.',
    usos:'Chá calmante; auxilia na digestão e no relaxamento.', cuidados:'Evitar na gravidez; moderar o consumo.', imagem:'', tipo:'capim', cor:'#8cc152', vaso:'#c9b79c' },
  { id:7, nome:'Cidreira', cientifico:'Lippia alba', populares:'Erva-cidreira, falsa-melissa, carmelitana.',
    usos:'Chá (ajuda na ansiedade e no sono), melhora a digestão e alivia cólicas e gases.', cuidados:'Evitar na gravidez e amamentação.', imagem:'', tipo:'lanc', cor:'#4fae6e', vaso:'#b8693c' },
  { id:8, nome:'Malvarisco', cientifico:'Plectranthus amboinicus', populares:'Hortelã-grosso, orégano-grosso, hortelã-da-folha-grossa.',
    usos:'Chá ou lambedor para tosse, rouquidão e gripe; também usado como tempero.', cuidados:'Evitar na gravidez; usar com moderação.', imagem:'', tipo:'ovais', cor:'#5fb08a', vaso:'#d8d2c4' },
  { id:9, nome:'Alfavaca', cientifico:'Ocimum gratissimum', populares:'Alfavaca-cravo, basilicão.',
    usos:'Chá para gripe, tosse e digestão; usada como tempero.', cuidados:'Evitar na gravidez; usar com moderação.', imagem:'', tipo:'lanc', cor:'#6cc070', vaso:'#a9573a' }
];

/* Desenho SVG da planta (usado quando não há foto) */
const L = (a, l, w, c, o) => `<path fill="${c}" fill-opacity="${o}" transform="rotate(${a} 50 80)" d="M50 80C${50-w} ${80-l*.35} ${50-w*.6} ${80-l*.85} 50 ${80-l}C${50+w*.6} ${80-l*.85} ${50+w} ${80-l*.35} 50 80Z"/>`;
const TIPOS = {
  lanc:{a:[-62,-32,0,32,62],l:[38,52,60,52,38],w:15}, ovais:{a:[-66,-34,0,34,66],l:[30,38,44,38,30],w:22},
  aloe:{a:[-72,-44,-18,18,44,72],l:[36,48,58,58,48,36],w:10}, capim:{a:[-52,-34,-18,-6,6,18,34,52],l:[44,56,62,66,66,62,56,44],w:5}
};
function img(p) {
  if (p.imagem) return p.imagem;
  const t = TIPOS[p.tipo];
  const s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 118">${t.a.map((a, i) => L(a, t.l[i], t.w, p.cor, i % 2 ? .8 : 1)).join('')}<path d="M30 86h40l-5 24a4 4 0 0 1-4 3H39a4 4 0 0 1-4-3Z" fill="${p.vaso}"/><rect x="27" y="80" width="46" height="9" rx="3" fill="${p.vaso}"/><rect x="27" y="80" width="46" height="3" rx="1.5" fill="#fff" fill-opacity=".25"/></svg>`;
  return 'data:image/svg+xml,' + encodeURIComponent(s);
}

const $ = (s) => document.querySelector(s);
const home = $('#home'), vitrine = $('#vitrine'), grid = $('#grid'), sheet = $('#sheet'), overlay = $('#overlay');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
let wiggleTL, wiggleTimer, sheetOpen = false, loops = [];

PLANTAS.forEach((p) => {
  const b = document.createElement('button');
  b.className = 'plant-card'; b.type = 'button'; b.dataset.id = p.id; b.style.setProperty('--acc', p.cor);
  b.setAttribute('aria-label', 'Ver detalhes de ' + p.nome);
  b.innerHTML = `<i class="pd"></i><img src="${img(p)}" alt="" loading="lazy" decoding="async" width="100" height="118"><span>${p.nome}</span>`;
  grid.appendChild(b);
});
const cards = () => gsap.utils.toArray('.plant-card');

/* Carregamento -> Início */
gsap.set(['.card-home > *'], { autoAlpha: 0 });
gsap.set('.card-home', { autoAlpha: 0 });
const prog = { v: 0 };
gsap.timeline({ onComplete: showHome })
  .fromTo('.sprout path', { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.8, stagger: .35, ease: 'power1.inOut' }, 0)
  .fromTo('#loader h1', { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: .7 }, .3)
  .to(prog, { v: 1, duration: 2.2, ease: 'power1.inOut', onUpdate() { $('#bar').style.transform = `scaleX(${prog.v})`; $('#pct').textContent = Math.round(prog.v * 100) + '%'; } }, 0)
  .to('#loader', { yPercent: -100, duration: .8, ease: 'power4.inOut' }, '+=.2')
  .set('#loader', { display: 'none' });
function showHome() {
  gsap.timeline()
    .to('.card-home', { autoAlpha: 1, duration: .1 })
    .from('.card-home', { y: 50, scale: .94, duration: .9, ease: 'power3.out' }, 0)
    .to('.card-home > *', { autoAlpha: 1, y: 0, duration: .6, stagger: .12, ease: 'power2.out' }, .2);
  gsap.from('.card-home > *', { y: 16, duration: .6, stagger: .12, delay: .2, ease: 'power2.out' });
  if (!reduce) gsap.utils.toArray('.lf').forEach((l, i) =>
    gsap.to(l, { rotation: '+=' + (i % 2 ? 6 : -6), x: i % 2 ? 8 : -8, duration: 3 + i * .4, repeat: -1, yoyo: true, ease: 'sine.inOut', transformOrigin: '0 0' }));
}

/* Tela 1 -> Tela 2 */
$('#btn-start').addEventListener('click', (e) => {
  e.currentTarget.disabled = true; vitrine.hidden = false;
  gsap.set(cards(), { autoAlpha: 0, y: 50, scale: .88 });
  gsap.set(['.vt-title', '.vt-sub'], { autoAlpha: 0, y: -16 });
  gsap.timeline({ defaults: { ease: 'power2.out' } })
    .to(home, { autoAlpha: 0, scale: 1.08, duration: .6, ease: 'power2.in', onComplete: () => (home.hidden = true) })
    .to(['.vt-title', '.vt-sub'], { autoAlpha: 1, y: 0, duration: .5, stagger: .1 }, '-=.2')
    .to(cards(), { autoAlpha: 1, y: 0, scale: 1, duration: .6, stagger: .07, ease: 'back.out(1.6)' }, '-=.25')
    .add(startWiggle);
});

/* Chamada para toque: pulso/wiggle periódico + clique */
function startWiggle() {
  if (reduce) return;
  const run = () => {
    if (sheetOpen) return;
    wiggleTL = gsap.timeline()
      .to(cards(), { rotation: 2.5, scale: 1.04, duration: .09, stagger: { each: .05, from: 'random' }, ease: 'sine.inOut' })
      .to(cards(), { rotation: -2.5, duration: .09, stagger: { each: .05, from: 'random' }, repeat: 1, yoyo: true })
      .to(cards(), { rotation: 0, scale: 1, duration: .25, ease: 'power2.out' });
  };
  clearInterval(wiggleTimer); wiggleTimer = setInterval(run, 4500);
}
grid.addEventListener('pointerdown', (e) => { const c = e.target.closest('.plant-card'); c && gsap.to(c, { scale: .92, duration: .12, overwrite: 'auto' }); });
['pointerup', 'pointerleave', 'pointercancel'].forEach((ev) => grid.addEventListener(ev, (e) => {
  const c = e.target.closest('.plant-card'); c && gsap.to(c, { scale: 1, rotation: 0, duration: .25, ease: 'back.out(2)', overwrite: 'auto' });
}, true));

/* Detalhes */
grid.addEventListener('click', (e) => {
  const c = e.target.closest('.plant-card'); if (!c) return;
  const p = PLANTAS.find((x) => x.id === +c.dataset.id);
  sheet.style.setProperty('--acc', p.cor);
  $('#b-img').src = img(p); $('#b-img').alt = p.nome;
  $('#d-title').textContent = p.nome; $('#d-cient').textContent = p.cientifico;
  $('#d-pop').textContent = p.populares; $('#d-usos').textContent = p.usos; $('#d-cuidados').textContent = p.cuidados;
  openSheet();
});
function openSheet() {
  sheetOpen = true; wiggleTL && wiggleTL.kill(); gsap.set(cards(), { rotation: 0, scale: 1 });
  overlay.hidden = sheet.hidden = false; $('.body').scrollTop = 0;
  gsap.fromTo(overlay, { autoAlpha: 0 }, { autoAlpha: 1, duration: .35 });
  gsap.fromTo(sheet, { yPercent: 105 }, { yPercent: 0, duration: .7, ease: 'power4.out' });
  gsap.fromTo('.b-plant', { scale: .45, y: 40, rotation: -10, autoAlpha: 0 }, { scale: 1, y: 0, rotation: 0, autoAlpha: 1, duration: 1, delay: .2, ease: 'back.out(1.7)' });
  gsap.fromTo('.glow', { scale: .3, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 1.1, delay: .15, ease: 'power2.out' });
  gsap.from('.b-text > *', { y: 20, autoAlpha: 0, duration: .5, stagger: .1, delay: .45 });
  gsap.from('.body > *', { y: 16, autoAlpha: 0, duration: .45, stagger: .06, delay: .5 });
  if (!reduce) {
    loops.push(gsap.to('.b-plant', { y: -7, rotation: 1.6, duration: 2.4, delay: 1.2, repeat: -1, yoyo: true, ease: 'sine.inOut' }),
      gsap.to('.glow', { scale: 1.12, duration: 2.6, delay: 1.2, repeat: -1, yoyo: true, ease: 'sine.inOut' }));
    gsap.utils.toArray('.b-leaf').forEach((l, i) => {
      gsap.set(l, { left: gsap.utils.random(6, 90) + '%', top: gsap.utils.random(15, 75) + '%', scale: gsap.utils.random(.6, 1.4), rotation: gsap.utils.random(0, 180), autoAlpha: 0 });
      loops.push(gsap.to(l, { autoAlpha: .6, y: gsap.utils.random(-30, 30), x: gsap.utils.random(-25, 25), rotation: '+=120', duration: gsap.utils.random(3, 5), delay: .4 + i * .15, repeat: -1, yoyo: true, ease: 'sine.inOut' }));
    });
  }
  $('#btn-close').focus({ preventScroll: true });
}
function closeSheet() {
  if (!sheetOpen) return; sheetOpen = false;
  gsap.to(sheet, { yPercent: 105, duration: .5, ease: 'power3.in', onComplete: () => { sheet.hidden = true; loops.forEach((t) => t.kill()); loops = []; } });
  gsap.to(overlay, { autoAlpha: 0, duration: .4, onComplete: () => (overlay.hidden = true) });
}
$('#btn-close').addEventListener('click', closeSheet);
overlay.addEventListener('click', closeSheet);
addEventListener('keydown', (e) => e.key === 'Escape' && closeSheet());
