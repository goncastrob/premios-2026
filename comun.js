// ====== PEGÁ ACÁ LA CONFIGURACIÓN DE TU PROYECTO DE FIREBASE ======
// Firebase → Configuración del proyecto → Tus apps → Web → firebaseConfig
export const FIREBASE_CONFIG = {
  apiKey: 'AIzaSyC260M7gdf-2l7VIx4Pwq7UHD-j9Y-TkIk',
  authDomain: 'votacion-c73e5.firebaseapp.com',
  databaseURL: 'https://votacion-c73e5-default-rtdb.firebaseio.com',
  projectId: 'votacion-c73e5',
  appId: '1:858049038693:web:374240f4ed14a2736ef98c',
};
// ===================================================================

import { initializeApp } from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js';
import { getAuth, connectAuthEmulator } from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js';
import { getDatabase, connectDatabaseEmulator } from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-database.js';

const emu = new URLSearchParams(location.search).has('emu'); // solo para pruebas locales
const app = initializeApp(emu ? { apiKey: 'demo', projectId: 'demo-premios', databaseURL: 'http://127.0.0.1:9000?ns=demo-premios-default-rtdb' } : FIREBASE_CONFIG);
export const auth = getAuth(app);
export const db = getDatabase(app);
if (emu) {
  connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true });
  connectDatabaseEmulator(db, '127.0.0.1', 9000);
}

export const CATEGORIAS_INICIALES = [
  ['El GPS de la Dirección', 'Al que siempre sabe dónde está todo y dónde encontrar cada expediente.'],
  ['El último minuto de oro', 'Al que trabaja mejor cuando el plazo vence hoy.'],
  ['El Google humano', 'Al que tiene respuesta para absolutamente todo.'],
  ['El desaparecido en acción', 'Al que nunca se sabe dónde está, pero siempre aparece.'],
  ['El rey/la reina del Excel', 'Al que tiene una planilla para cada situación de la vida.'],
  ['El detector de errores', 'No se le escapa ni una coma, ni un número, ni un expediente.'],
  ['El campeón del mate/café', 'Siempre está con su combustible en la mano.'],
  ['El vocero oficial', 'Al que siempre tiene algo para contar.'],
  ['El WiFi humano', 'Está conectado a todos los grupos y sabe todas las novedades.'],
  ['El solucionador serial', 'Cuando todos entran en pánico, aparece con la solución.'],
  ['El premio paciencia infinita', 'Por soportar lo que no está escrito.'],
  ['El alma de la Dirección', 'Siempre aporta humor, alegría y buena onda.'],
  ['El sobreviviente del año', 'Por haber llegado hasta acá y seguir sonriendo.'],
].map(([premio, desc]) => ({ premio, desc, opciones: [] }));

export const $ = id => document.getElementById(id);
export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const catId = i => 'c' + String(i).padStart(2, '0');

/** Opciones de una categoría: las propias o, si no tiene, la lista general. */
export const opcionesDe = (config, i) => {
  const c = (config.categorias || [])[i] || {};
  const propias = (c.opciones || []).filter(Boolean);
  return propias.length ? propias : (config.nominados || []).filter(Boolean);
};

/** Ranking a partir de los votos { uid: nombre }, ignorando nombres que no son opción. */
export const ranking = (votos, opciones) => {
  const t = {};
  Object.values(votos || {}).forEach(n => { if (opciones.includes(n)) t[n] = (t[n] || 0) + 1; });
  return Object.entries(t).map(([nombre, v]) => ({ nombre, votos: v })).sort((a, b) => b.votos - a.votos);
};

export const ganadores = rk => rk.length ? rk.filter(x => x.votos === rk[0].votos).map(x => x.nombre) : [];

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
export function confeti(ms) {
  const cv = $('confeti');
  if (reduce || !cv) return;
  const cx = cv.getContext('2d');
  cv.width = innerWidth; cv.height = innerHeight;
  const cols = ['#f2c14e', '#ffdf8a', '#ff6b6b', '#fff4e6', '#c8902a'];
  const ps = Array.from({ length: 160 }, () => ({ x: Math.random() * cv.width, y: -20 - Math.random() * cv.height * .6, vx: (Math.random() - .5) * 3, vy: 2 + Math.random() * 4, r: Math.random() * 6.28, vr: (Math.random() - .5) * .3, w: 6 + Math.random() * 8, c: cols[Math.floor(Math.random() * cols.length)] }));
  const fin = performance.now() + ms;
  const cuadro = now => {
    cx.clearRect(0, 0, cv.width, cv.height);
    let vivos = 0;
    ps.forEach(p => {
      p.x += p.vx; p.y += p.vy; p.r += p.vr;
      if (p.y > cv.height + 20) { if (now < fin) { p.y = -20; p.x = Math.random() * cv.width; } else return; }
      vivos++;
      cx.save(); cx.translate(p.x, p.y); cx.rotate(p.r); cx.fillStyle = p.c; cx.fillRect(-p.w / 2, -p.w / 4, p.w, p.w / 2); cx.restore();
    });
    if (vivos) requestAnimationFrame(cuadro); else cx.clearRect(0, 0, cv.width, cv.height);
  };
  requestAnimationFrame(cuadro);
}

export const TROFEO = `<svg viewBox="0 0 200 220" aria-hidden="true"><defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#c8902a"/><stop offset=".45" stop-color="#ffe08f"/><stop offset="1" stop-color="#d39a2f"/></linearGradient></defs><path d="M52 22h96v46c0 30-21 54-48 54S52 98 52 68z" fill="url(#g)"/><path d="M52 34H26c0 30 12 46 32 50M148 34h26c0 30-12 46-32 50" fill="none" stroke="url(#g)" stroke-width="9" stroke-linecap="round"/><rect x="90" y="120" width="20" height="34" fill="url(#g)"/><path d="M62 154h76l8 24H54z" fill="url(#g)"/><rect x="46" y="178" width="108" height="24" rx="4" fill="#2a0713"/><rect x="62" y="186" width="76" height="8" rx="2" fill="#f2c14e" opacity=".8"/><path d="M100 42l7 14 15 2-11 10 3 15-14-7-14 7 3-15-11-10 15-2z" fill="#fff4e6" opacity=".9"/></svg>`;

/* ---------- fotos ---------- */
/** Clave segura para Firebase a partir del nombre (no admite . # $ [ ] /). */
export const fotoKey = n => String(n).trim().toLowerCase().replace(/[.#$\[\]\/\s]+/g, '_').slice(0, 100) || '_';
const iniciales = n => String(n).trim().split(/\s+/).slice(0, 2).map(p => p[0] || '').join('').toUpperCase();

/** HTML de la cara de alguien: sticker si la foto es recortada, círculo si no, iniciales si no hay foto. */
export function caraHTML(nombre, fotos, extra = '') {
  const f = (fotos || {})[fotoKey(nombre)];
  if (f && typeof f.img === 'string' && /^data:image\/(png|webp|jpeg);base64,[A-Za-z0-9+/=]+$/.test(f.img)) {
    return `<span class="cara ${f.recorte ? 'sticker' : 'redonda'} ${extra}"><img src="${f.img}" alt=""></span>`;
  }
  return `<span class="cara inic ${extra}" aria-hidden="true">${esc(iniciales(nombre))}</span>`;
}

/** Achica una imagen a 300 px, detecta si tiene fondo transparente y la devuelve como data URL. */
export function prepararFoto(file) {
  return new Promise((ok, mal) => {
    const url = URL.createObjectURL(file), img = new Image();
    img.onerror = () => { URL.revokeObjectURL(url); mal(new Error('No se pudo leer la imagen.')); };
    img.onload = () => {
      URL.revokeObjectURL(url);
      const L = 300, cv = document.createElement('canvas'), cx = cv.getContext('2d');
      // ¿tiene transparencia? se mira en chico
      const t = document.createElement('canvas'); t.width = t.height = 48;
      const tx = t.getContext('2d'); tx.drawImage(img, 0, 0, 48, 48);
      const px = tx.getImageData(0, 0, 48, 48).data;
      let transp = 0; for (let i = 3; i < px.length; i += 4) if (px[i] < 200) transp++;
      const recorte = transp > 48 * 48 * 0.08;
      cv.width = cv.height = L;
      if (recorte) {
        // sticker: entra entero, centrado
        const r = Math.min(L / img.width, L / img.height);
        const w = img.width * r, h = img.height * r;
        cx.drawImage(img, (L - w) / 2, (L - h) / 2, w, h);
      } else {
        // foto común: recorte cuadrado centrado, un poco hacia arriba (las caras suelen estar arriba)
        const s = Math.min(img.width, img.height);
        const sx = (img.width - s) / 2, sy = Math.max(0, (img.height - s) * 0.3);
        cx.drawImage(img, sx, sy, s, s, 0, 0, L, L);
      }
      let data = cv.toDataURL('image/webp', 0.85);
      if (!data.startsWith('data:image/webp')) data = recorte ? cv.toDataURL('image/png') : cv.toDataURL('image/jpeg', 0.85);
      ok({ img: data, recorte });
    };
    img.src = url;
  });
}
