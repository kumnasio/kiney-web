<template>
  <header class="page-head wrap">
    <p class="eyebrow hero-enter" style="--n: 0">Colaboraciones <span class="dot">·</span> Marcas y agencias</p>
    <h1 class="display hero-enter" style="--n: 1">Hagamos algo <br>que se vea bien.</h1>
    <p class="lead hero-enter" style="--n: 2">
      Pruebo el producto en mi setup durante semanas y cuento lo que encuentro. Así lo recomiendo
      con credibilidad y mi público confía en lo que ve.
    </p>
  </header>

  <!-- Cifras -->
  <section class="wrap block" aria-labelledby="cifras-title">
    <h2 id="cifras-title" class="sr-only">El canal en cifras</h2>
    <dl class="kpis">
      <div v-for="(k, i) in kpis" :key="k.t" class="kpi" v-reveal="i * 60">
        <dt>{{ k.t }}</dt>
        <dd>{{ k.v }}</dd>
      </div>
    </dl>
    <p class="fuente mono">Datos de YouTube Studio a {{ fecha }}.</p>
  </section>

  <!-- Público -->
  <section class="wrap block publico" aria-labelledby="publico-title">
    <div v-reveal>
      <p class="eyebrow">01 <span class="dot">/</span> Quién me ve</p>
      <h2 id="publico-title" class="headline">Jugadores de PC <br>a ambos lados del Atlántico.</h2>
      <p class="lead">
        El {{ PUBLICO.hombres }} % son hombres y el {{ PUBLICO.edad18a34 }} % tiene entre 18 y 34 años:
        gente que monta, mejora y compra su propio equipo.
      </p>
    </div>
    <div class="bars" v-reveal="100">
      <div class="bar-group">
        <p class="eyebrow">Países · % de visualizaciones</p>
        <ul>
          <li v-for="p in PUBLICO.paises" :key="p.codigo">
            <span class="lbl">{{ p.nombre }}</span>
            <span class="track"><span class="fill" :style="{ '--w': p.pct / maxPais }"></span></span>
            <span class="val mono">{{ p.pct }} %</span>
          </li>
        </ul>
      </div>
      <div class="bar-group">
        <p class="eyebrow">Edad · % de público</p>
        <ul>
          <li v-for="e in PUBLICO.edades" :key="e.rango">
            <span class="lbl mono">{{ e.rango }}</span>
            <span class="track"><span class="fill" :style="{ '--w': e.pct / maxEdad }"></span></span>
            <span class="val mono">{{ e.pct }} %</span>
          </li>
        </ul>
      </div>
    </div>
  </section>

  <!-- Formulario -->
  <section class="wrap block" id="contacto" aria-labelledby="form-title">
    <div class="form-card" v-reveal>
      <div class="form-intro">
        <p class="eyebrow">02 <span class="dot">/</span> Contacto</p>
        <h2 id="form-title" class="headline">Cuéntame tu idea.</h2>
        <p class="lead">Te respondo en menos de 48 horas. Si lo prefieres, escríbeme directamente a <a :href="`mailto:${EMAIL}`">{{ EMAIL }}</a>.</p>
      </div>

      <Transition name="swap" mode="out-in">
        <div v-if="estado === 'ok'" key="ok" class="done" role="status">
          <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="19" fill="none" stroke="currentColor" stroke-width="1.5"/><path class="tick" d="M12 20.5l5.5 5.5L28 15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
          <h3>Recibido. Gracias, {{ enviadoA }}.</h3>
          <p>Te escribo pronto a tu correo.</p>
          <button type="button" class="btn btn-ghost btn-sm" @click="estado = ''">Enviar otro mensaje</button>
        </div>

        <form v-else key="form" class="form" novalidate @submit.prevent="enviar">
          <div class="row">
            <label class="field">
              <span>Tu nombre</span>
              <input v-model.trim="f.nombre" name="nombre" autocomplete="name" required :aria-invalid="err.nombre ? 'true' : undefined">
              <small v-if="err.nombre" class="err">{{ err.nombre }}</small>
            </label>
            <label class="field">
              <span>Marca o empresa</span>
              <input v-model.trim="f.marca" name="marca" autocomplete="organization" required :aria-invalid="err.marca ? 'true' : undefined">
              <small v-if="err.marca" class="err">{{ err.marca }}</small>
            </label>
          </div>
          <label class="field">
            <span>Correo de contacto</span>
            <input v-model.trim="f.email" type="email" name="email" autocomplete="email" inputmode="email" required :aria-invalid="err.email ? 'true' : undefined">
            <small v-if="err.email" class="err">{{ err.email }}</small>
          </label>

          <fieldset class="field">
            <legend>¿Qué tienes en mente?</legend>
            <div class="opts">
              <label v-for="t in TIPOS" :key="t" class="opt" :class="{ on: f.tipo === t }">
                <input v-model="f.tipo" type="radio" name="tipo" :value="t">{{ t }}
              </label>
            </div>
          </fieldset>

          <div class="row">
            <label class="field">
              <span>Presupuesto aproximado <em>(opcional)</em></span>
              <select v-model="f.presupuesto" name="presupuesto">
                <option v-for="p in PRESUPUESTOS" :key="p" :value="p">{{ p }}</option>
              </select>
            </label>
            <label class="field">
              <span>¿Para cuándo? <em>(opcional)</em></span>
              <input v-model.trim="f.fecha" name="fecha" placeholder="p. ej. lanzamiento en marzo">
            </label>
          </div>

          <label class="field">
            <span>Mensaje</span>
            <textarea v-model.trim="f.mensaje" name="mensaje" rows="5" required placeholder="Producto, objetivo de la campaña y cualquier detalle útil." :aria-invalid="err.mensaje ? 'true' : undefined"></textarea>
            <small v-if="err.mensaje" class="err">{{ err.mensaje }}</small>
          </label>

          <!-- Trampa para bots: invisible para personas -->
          <input v-model="f.botcheck" type="checkbox" name="botcheck" class="trap" tabindex="-1" autocomplete="off" aria-hidden="true">

          <div class="send">
            <button type="submit" class="btn btn-primary" :disabled="estado === 'enviando'">
              {{ estado === 'enviando' ? 'Enviando…' : 'Enviar propuesta' }}
            </button>
            <p class="status" role="status" aria-live="polite">{{ estado === 'error' ? 'No se ha podido enviar. Prueba otra vez o escríbeme al correo.' : '' }}</p>
          </div>
        </form>
      </Transition>
    </div>
  </section>
</template>

<script setup>
import { nextTick, reactive, ref } from 'vue'
import { CIFRAS, EMAIL, PUBLICO, fmt } from '@/data/canal'

const fecha = new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(CIFRAS.fecha + 'T12:00:00'))
const kpis = [
  { t: 'suscriptores', v: fmt(CIFRAS.suscriptores) },
  { t: 'visualizaciones totales', v: fmt(CIFRAS.visitasTotales) },
  { t: 'visualizaciones en 90 días', v: fmt(CIFRAS.visitas90d) },
  { t: 'récord en un vídeo', v: fmt(CIFRAS.mejorVideo) }
]
const maxPais = Math.max(...PUBLICO.paises.map((p) => p.pct))
const maxEdad = Math.max(...PUBLICO.edades.map((e) => e.pct))

const TIPOS = ['Review dedicada', 'Integración en un vídeo', 'Shorts y TikTok', 'Otra idea']
const PRESUPUESTOS = ['Sin definir', 'Envío de producto', 'Menos de 500 €', '500 – 1.500 €', '1.500 – 3.000 €', 'Más de 3.000 €']

const vacio = () => ({ nombre: '', marca: '', email: '', tipo: TIPOS[0], presupuesto: PRESUPUESTOS[0], fecha: '', mensaje: '', botcheck: false })
const f = reactive(vacio())
const err = reactive({})
const estado = ref('')
const enviadoA = ref('')

function validar() {
  for (const k of Object.keys(err)) delete err[k]
  if (!f.nombre) err.nombre = 'Dime cómo te llamas.'
  if (!f.marca) err.marca = 'Falta la marca o empresa.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) err.email = 'Revisa el correo: parece incompleto.'
  if (f.mensaje.length < 10) err.mensaje = 'Cuéntame un poco más (al menos una frase).'
  return Object.keys(err).length === 0
}

async function enviar(e) {
  if (!validar()) {
    await nextTick()
    e.target.querySelector('[aria-invalid="true"]')?.focus()
    return
  }
  if (f.botcheck) return

  const asunto = `Colaboración: ${f.marca} · ${f.tipo}`
  const cuerpo = [
    `Nombre: ${f.nombre}`, `Marca: ${f.marca}`, `Correo: ${f.email}`, `Tipo: ${f.tipo}`,
    `Presupuesto: ${f.presupuesto}`, `Fecha: ${f.fecha || '—'}`, '', f.mensaje
  ].join('\n')

  const clave = import.meta.env.VITE_WEB3FORMS_KEY
  if (!clave) {
    // Sin servicio configurado: abrir el correo del visitante con todo rellenado
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`
    return
  }

  estado.value = 'enviando'
  try {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: clave,
        subject: asunto,
        from_name: `${f.nombre} (${f.marca})`,
        replyto: f.email,
        nombre: f.nombre, marca: f.marca, email: f.email, tipo: f.tipo,
        presupuesto: f.presupuesto, fecha: f.fecha, mensaje: f.mensaje
      })
    })
    const data = await res.json()
    if (!data.success) throw new Error(data.message)
    enviadoA.value = f.nombre.split(' ')[0]
    Object.assign(f, vacio())
    estado.value = 'ok'
  } catch (error) {
    console.error('[colabora]', error)
    estado.value = 'error'
  }
}
</script>

<style scoped>
.page-head { display: grid; grid-template-columns: minmax(0, 1fr); gap: 22px; justify-items: start; padding-top: clamp(130px, 18vw, 190px); padding-bottom: 40px; }
.block { padding-block: clamp(40px, 6vw, 72px); }
.block:last-child { padding-bottom: 0; }

.kpis { margin: 0; display: grid; grid-template-columns: repeat(4, 1fr); border-top: 1px solid var(--line-strong); }
.kpi { display: grid; gap: 8px; padding: 28px 24px 0 0; }
.kpi + .kpi { padding-left: 24px; border-left: 1px solid var(--line); }
.kpi dt { order: 2; font: 500 11px/1.3 var(--font-mono); text-transform: uppercase; letter-spacing: 0.08em; color: var(--muted); }
.kpi dd { order: 1; margin: 0; font-family: var(--font-display); font-weight: 700; font-size: clamp(2.2rem, 5vw, 4rem); letter-spacing: -0.05em; line-height: 1; }
.fuente { margin-top: 20px; font-size: 12px; color: var(--dim); }
@media (max-width: 760px) {
  .kpis { grid-template-columns: 1fr 1fr; row-gap: 28px; }
  .kpi:nth-child(3) { padding-left: 0; border-left: 0; }
}

.publico { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(32px, 6vw, 80px); align-items: start; }
.publico > div:first-child { display: grid; gap: 18px; }
.bars { display: grid; gap: 36px; }
.bar-group { display: grid; gap: 14px; }
.bar-group ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 10px; }
.bar-group li { display: grid; grid-template-columns: 92px 1fr 44px; align-items: center; gap: 14px; font-size: 15px; }
.lbl { color: var(--text); }
.lbl.mono { font-size: 13px; }
.track { height: 8px; border-radius: 4px; background: var(--surface-2); overflow: hidden; }
.fill {
  display: block; height: 100%; border-radius: 4px; background: var(--amber);
  transform-origin: left; transform: scaleX(0);
  transition: transform 900ms var(--ease-out) 200ms;
}
.is-in .fill { transform: scaleX(var(--w)); }
.val { font-size: 13px; color: var(--muted); text-align: right; }
@media (max-width: 860px) { .publico { grid-template-columns: 1fr; } }

/* Formulario */
.form-card {
  display: grid; grid-template-columns: 0.9fr 1.1fr; gap: clamp(32px, 5vw, 72px);
  padding: clamp(28px, 5vw, 64px);
  border-radius: var(--r-lg);
  background: radial-gradient(70% 90% at 0% 0%, rgba(139, 92, 246, 0.18), transparent 60%), var(--surface);
  box-shadow: inset 0 0 0 1px var(--line);
}
.form-intro { display: grid; gap: 18px; align-content: start; }
.form-intro a { color: var(--text); text-decoration: underline; text-decoration-color: var(--line-strong); text-underline-offset: 4px; }
@media (max-width: 900px) { .form-card { grid-template-columns: 1fr; } }

.form { display: grid; gap: 18px; }
.row { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; }
@media (max-width: 560px) { .row { grid-template-columns: 1fr; } }
.field { display: grid; gap: 8px; border: 0; padding: 0; margin: 0; min-width: 0; }
.field > span, legend { font-size: 14px; font-weight: 500; color: var(--muted); padding: 0; margin-bottom: 8px; }
.field > span { margin-bottom: 0; }
em { font-style: normal; color: var(--dim); }
input:not([type='radio']):not([type='checkbox']), select, textarea {
  width: 100%; min-height: 48px; padding: 12px 14px;
  border: 0; border-radius: 12px;
  background: var(--bg); color: var(--text);
  box-shadow: inset 0 0 0 1px var(--line-strong);
  font-size: 16px;
  transition: box-shadow 200ms ease;
}
textarea { resize: vertical; min-height: 128px; line-height: 1.5; }
select { appearance: none; background-image: linear-gradient(45deg, transparent 50%, var(--muted) 50%), linear-gradient(135deg, var(--muted) 50%, transparent 50%); background-position: calc(100% - 20px) 50%, calc(100% - 15px) 50%; background-size: 5px 5px; background-repeat: no-repeat; padding-right: 40px; }
::placeholder { color: var(--dim); }
input:focus-visible, select:focus-visible, textarea:focus-visible { outline: none; box-shadow: inset 0 0 0 2px var(--amber); }
[aria-invalid='true'] { box-shadow: inset 0 0 0 1px #ff7a6b !important; }
.err { color: #ff9a8e; font-size: 13px; }

.opts { display: flex; flex-wrap: wrap; gap: 8px; }
.opt {
  position: relative; display: inline-flex; align-items: center; height: 42px; padding: 0 16px;
  border-radius: var(--r-pill); background: var(--bg); color: var(--muted);
  box-shadow: inset 0 0 0 1px var(--line-strong);
  font-size: 14px; font-weight: 500; cursor: pointer;
  transition: color 200ms ease, box-shadow 200ms ease, transform 160ms var(--ease-out);
}
.opt input { position: absolute; opacity: 0; pointer-events: none; }
.opt.on { color: var(--text); box-shadow: inset 0 0 0 1.5px var(--amber); }
.opt:has(input:focus-visible) { outline: 2px solid var(--amber); outline-offset: 3px; }
.opt:active { transform: scale(0.97); }

.trap { position: absolute; left: -9999px; }
.send { display: flex; flex-wrap: wrap; align-items: center; gap: 16px; margin-top: 6px; }
.btn:disabled { opacity: 0.6; cursor: progress; }
.status { color: #ff9a8e; font-size: 14px; }

.done { display: grid; gap: 12px; justify-items: start; align-content: center; color: var(--text); }
.done svg { color: var(--amber); }
.done h3 { font-family: var(--font-display); font-size: 28px; letter-spacing: -0.03em; }
.done p { color: var(--muted); }
.tick { stroke-dasharray: 26; stroke-dashoffset: 26; animation: trazo 500ms var(--ease-out) 150ms forwards; }
@keyframes trazo { to { stroke-dashoffset: 0; } }
.swap-enter-active, .swap-leave-active { transition: opacity 200ms ease, transform 200ms var(--ease-out); }
.swap-enter-from { opacity: 0; transform: translateY(8px); }
.swap-leave-to { opacity: 0; }

.hero-enter { animation: subir 900ms var(--ease-out) both; animation-delay: calc(var(--n) * 90ms + 100ms); }
@keyframes subir { from { opacity: 0; transform: translateY(24px); } }
@media (max-width: 600px) { .page-head .display br { display: none; } }
@media (prefers-reduced-motion: reduce) {
  .hero-enter { animation-name: aparecer; }
  @keyframes aparecer { from { opacity: 0; } }
  .fill { transition: none; }
  .tick { animation: none; stroke-dashoffset: 0; }
}
</style>
