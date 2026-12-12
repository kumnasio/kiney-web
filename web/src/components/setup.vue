<template>
    <section id="setup" class="section" aria-labelledby="setup-title">

        <header v-reveal:titulo class="section-head">
            <span class="eyebrow">Mi setup</span>
            <h2 id="setup-title" class="display">Lo que uso cada día.</h2>
            <p class="lead">
                Pasa por cada componente y te señalo dónde está dentro de mi PC.
            </p>
        </header>


        <p v-if="error" class="aviso" role="status">
            No se han podido cargar los productos. Recarga la página en un momento.
        </p>

        <template v-else>
            <div class="plano" :aria-busy="cargando">

                <!-- Izquierda: el plano del PC con un punto por componente -->
                <figure v-reveal class="plano-imagen" :class="{ enfocado: activo !== null }" :style="recorte">
                    <img
                        src="/pc-blueprint.jpeg"
                        alt="Plano de mi PC por dentro"
                        width="1231"
                        height="800"
                        decoding="async"
                    >

                    <span
                        v-for="(p, i) in pc"
                        :key="p.modelo"
                        class="punto"
                        :class="{ activo: activo === i }"
                        :style="{ left: p.left + '%', top: p.top + '%' }"
                        aria-hidden="true"
                        @mouseenter="activo = i"
                        @mouseleave="activo = null"
                    >
                        <span class="punto-num">{{ i + 1 }}</span>
                        <span class="punto-nombre">{{ p.tipo }}</span>
                    </span>
                </figure>

                <!-- Derecha: lista de componentes con su enlace -->
                <ol class="lista" @mouseleave="activo = null">
                    <template v-if="cargando">
                        <li v-for="n in 4" :key="n" class="fila esqueleto" aria-hidden="true"></li>
                    </template>

                    <template v-else>
                        <li v-for="(p, i) in pc" :key="p.modelo">
                            <a
                                :href="p.enlace"
                                target="_blank"
                                rel="noopener noreferrer sponsored"
                                class="fila"
                                :class="{ activo: activo === i }"
                                :aria-label="`${p.tipo}: ${p.modelo}. Ver en Amazon (enlace de afiliado, se abre en otra pestaña)`"
                                @mouseenter="activo = i"
                                @focus="activo = i"
                                @blur="activo = null"
                            >
                                <span class="fila-num" aria-hidden="true">{{ i + 1 }}</span>

                                <span class="fila-texto">
                                    <span class="fila-tipo">{{ p.tipo }}</span>
                                    <span class="fila-modelo">{{ p.modelo }}</span>
                                </span>

                                <span class="fila-amazon" aria-hidden="true">
                                    Ver en Amazon
                                    <i class="pi pi-arrow-up-right"></i>
                                </span>
                            </a>
                        </li>
                    </template>
                </ol>
            </div>


            <!-- Periféricos: no salen en el plano, van debajo -->
            <div v-if="perifericos.length" class="perifericos">
                <h3 class="perifericos-titulo">Y en la mesa</h3>

                <ul class="perifericos-lista">
                    <li v-for="p in perifericos" :key="p.modelo">
                        <a
                            :href="p.enlace"
                            target="_blank"
                            rel="noopener noreferrer sponsored"
                            class="fila"
                            :aria-label="`${p.tipo}: ${p.modelo}. Ver en Amazon (enlace de afiliado, se abre en otra pestaña)`"
                        >
                            <span class="fila-texto">
                                <span class="fila-tipo">{{ p.tipo }}</span>
                                <span class="fila-modelo">{{ p.modelo }}</span>
                            </span>

                            <span class="fila-amazon" aria-hidden="true">
                                Ver en Amazon
                                <i class="pi pi-arrow-up-right"></i>
                            </span>
                        </a>
                    </li>
                </ul>
            </div>
        </template>

        <div class="mas">
            <RouterLink to="/recomendaciones" class="btn">
                Ver todas mis recomendaciones
                <span class="btn-arrow" aria-hidden="true"><i class="pi pi-arrow-right"></i></span>
            </RouterLink>
        </div>

    </section>
</template>


<script setup>
// Los productos salen de la pestaña "setup" de tu Google Sheets (ver web/src/data/README.md).
// La posición de cada punto en el plano sale de las columnas x / y (en %, opcionales).
// Si una fila no las trae, se coloca sola según su "tipo" (procesador, gráfica, RAM…).
import { computed, ref } from 'vue'
import { useHoja } from '@/composables/useHoja'

const { filas, cargando, error } = useHoja('setup')
const activo = ref(null)

// Dónde está cada pieza en /public/pc-blueprint.jpeg (porcentaje de ancho y de alto)
const POSICIONES = [
    { patron: /procesador|cpu/i, x: 43, y: 46 },
    { patron: /gr[aá]fica|gpu/i, x: 41, y: 66 },
    { patron: /ram|memoria/i, x: 51, y: 47 },
    { patron: /refrigeraci|l[ií]quida|disipador|radiador/i, x: 64, y: 36 },
    { patron: /placa|motherboard/i, x: 36, y: 38 },
    { patron: /fuente|psu/i, x: 50, y: 80 },
    { patron: /ssd|almacenamiento|disco|nvme/i, x: 47, y: 75 },
    { patron: /ventilador/i, x: 64, y: 70 },
    { patron: /caja|torre|chasis/i, x: 73, y: 14 }
]

function posicion(p) {
    const x = parseFloat(p.x)
    const y = parseFloat(p.y)
    if (!Number.isNaN(x) && !Number.isNaN(y)) return { x, y }
    const pos = POSICIONES.find((pos) => pos.patron.test(p.tipo ?? ''))
    return pos ? { x: pos.x, y: pos.y } : { x: 50, y: 50 }
}

// La imagen se recorta para que la torre llene el marco (sin la franja negra de arriba
// ni tanto margen de cuadrícula). Recorte en píxeles de la imagen original (1231 × 800):
const IMG = { ancho: 1231, alto: 800 }
const RECORTE = { x: 190, y: 50, ancho: 850, alto: 720 }

// Pasa una posición en % de la imagen completa a % del marco recortado
function enMarco({ x, y }) {
    return {
        left: ((x / 100) * IMG.ancho - RECORTE.x) / RECORTE.ancho * 100,
        top: ((y / 100) * IMG.alto - RECORTE.y) / RECORTE.alto * 100
    }
}

const recorte = {
    aspectRatio: `${RECORTE.ancho} / ${RECORTE.alto}`,
    '--img-w': `${(IMG.ancho / RECORTE.ancho) * 100}%`,
    '--img-x': `${(-RECORTE.x / RECORTE.ancho) * 100}%`,
    '--img-y': `${(-RECORTE.y / RECORTE.alto) * 100}%`
}

const pc = computed(() =>
    filas.value
        .filter((p) => p.seccion?.toLowerCase().startsWith('pc'))
        .map((p) => ({ ...p, ...enMarco(posicion(p)) }))
)

const perifericos = computed(() =>
    filas.value.filter((p) => p.seccion?.toLowerCase().startsWith('perif'))
)
</script>


<style scoped>

/* DOS COLUMNAS: plano a la izquierda, lista a la derecha */

.plano {
    display: grid;
    grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr);
    align-items: center;
    gap: clamp(20px, 3vw, 40px);
}


/* PLANO */

.plano-imagen {
    position: relative;
    margin: 0;
    overflow: hidden;

    border-radius: var(--r-card);
    border: 1px solid var(--glass-edge);
    box-shadow: var(--glass-shadow);
    background: #111;
}

.plano-imagen img {
    position: absolute;
    left: var(--img-x);
    top: var(--img-y);
    width: var(--img-w);
    max-width: none;
    height: auto;

    transition: filter var(--base) var(--ease);
}

/* Con un componente señalado, el plano se apaga un poco para que el punto destaque */
.plano-imagen.enfocado img {
    filter: brightness(0.65);
}


/* PUNTOS */

.punto {
    position: absolute;
    z-index: 1;
    display: grid;
    place-items: center;

    width: 26px;
    height: 26px;
    translate: -50% -50%;

    border-radius: 50%;
    background: rgba(11, 10, 9, 0.55);
    -webkit-backdrop-filter: blur(10px) saturate(160%);
    backdrop-filter: blur(10px) saturate(160%);
    border: 1px solid rgba(239, 232, 218, 0.55);
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.45);

    color: var(--cream);
    font-size: 12px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;

    transition:
        scale var(--base) var(--ease-out),
        background-color var(--fast) var(--ease),
        color var(--fast) var(--ease),
        opacity var(--base) var(--ease),
        border-color var(--fast) var(--ease),
        box-shadow var(--base) var(--ease);
}

/* Halo que late suave alrededor de cada punto */
.punto::before {
    content: "";
    position: absolute;
    inset: -1px;
    border-radius: inherit;
    border: 1px solid rgba(239, 232, 218, 0.6);
    animation: latido 2.6s var(--ease-out) infinite;
    pointer-events: none;
}

@keyframes latido {
    from { scale: 1; opacity: 0.8; }
    to { scale: 2.1; opacity: 0; }
}

.enfocado .punto:not(.activo) {
    opacity: 0.35;
}

.punto.activo {
    z-index: 2;
    scale: 1.3;
    background: var(--cream);
    border-color: var(--cream);
    color: var(--ink);
    box-shadow: 0 0 0 6px rgba(239, 232, 218, 0.18), 0 0 28px rgba(239, 232, 218, 0.55);
}

.punto.activo::before {
    animation-duration: 1.3s;
}

/* Nombre del componente junto al punto activo */
.punto-nombre {
    position: absolute;
    left: calc(100% + 8px);
    top: 50%;

    padding: 4px 9px;
    border-radius: var(--r-pill);

    background: rgba(11, 10, 9, 0.75);
    -webkit-backdrop-filter: blur(12px) saturate(160%);
    backdrop-filter: blur(12px) saturate(160%);
    border: 1px solid var(--glass-edge);
    color: var(--cream);

    font-size: 10px;
    font-weight: 500;
    white-space: nowrap;

    opacity: 0;
    translate: -4px -50%;
    pointer-events: none;

    transition:
        opacity var(--fast) var(--ease),
        translate var(--base) var(--ease-out);
}

.punto.activo .punto-nombre {
    opacity: 1;
    translate: 0 -50%;
}


/* LISTA */

.lista,
.perifericos-lista {
    display: grid;
    gap: 10px;
    margin: 0;
    padding: 0;
    list-style: none;
}

.fila {
    display: flex;
    align-items: center;
    gap: 14px;

    padding: 14px 16px;

    background: var(--glass-fill);
    -webkit-backdrop-filter: var(--glass-blur);
    backdrop-filter: var(--glass-blur);
    border: 1px solid var(--glass-edge);
    box-shadow: var(--glass-shadow);
    border-radius: var(--r-thumb);

    color: var(--cream);
    text-decoration: none;

    transition:
        transform var(--base) var(--ease),
        border-color var(--fast) var(--ease),
        background-color var(--fast) var(--ease);
}

.fila.activo,
.fila:focus-visible {
    transform: translateX(-4px);
    border-color: rgba(239, 232, 218, 0.5);
    background-color: rgba(255, 255, 255, 0.06);
}

@media (hover: hover) and (pointer: fine) {
    .perifericos .fila:hover {
        transform: translateY(-2px);
        border-color: rgba(239, 232, 218, 0.5);
    }
}

.fila:active {
    transform: scale(0.98);
}

.fila-num {
    display: grid;
    place-items: center;
    flex-shrink: 0;

    width: 28px;
    height: 28px;
    border-radius: 50%;

    border: 1px solid var(--hairline-strong);
    color: var(--cream-dim);
    font-size: 13px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;

    transition:
        background-color var(--fast) var(--ease),
        color var(--fast) var(--ease),
        border-color var(--fast) var(--ease);
}

.fila.activo .fila-num {
    background: var(--cream);
    border-color: var(--cream);
    color: var(--ink);
}

.fila-texto {
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
}

.fila-tipo {
    color: var(--muted);
    font-size: 13px;
}

.fila-modelo {
    font-size: 16px;
    font-weight: 600;
    letter-spacing: -0.02em;
    line-height: 1.25;
    overflow-wrap: anywhere;
}

/* Botón con el naranja de Amazon (el mismo que usan las tarjetas de /recomendaciones) */
.fila-amazon {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;

    padding: 8px 14px;
    border-radius: var(--r-pill);

    background: var(--amazon);
    color: var(--ink);
    box-shadow: 0 6px 20px rgba(255, 153, 0, 0.22), inset 0 1px 0 rgba(255, 255, 255, 0.45);

    font-size: 14px;
    font-weight: 600;
    white-space: nowrap;

    transition:
        background-color var(--fast) var(--ease),
        box-shadow var(--fast) var(--ease);
}

.fila-amazon .pi {
    font-size: 11px;
    transition: transform var(--base) var(--ease-out);
}

.fila.activo .fila-amazon,
.fila:focus-visible .fila-amazon {
    background: var(--amazon-hover);
    box-shadow: 0 8px 26px rgba(255, 153, 0, 0.38), inset 0 1px 0 rgba(255, 255, 255, 0.5);
}

.fila.activo .fila-amazon .pi,
.fila:focus-visible .fila-amazon .pi {
    transform: translate(2px, -2px);
}

@media (hover: hover) and (pointer: fine) {
    .perifericos .fila:hover .fila-amazon {
        background: var(--amazon-hover);
        box-shadow: 0 8px 26px rgba(255, 153, 0, 0.38), inset 0 1px 0 rgba(255, 255, 255, 0.5);
    }

    .perifericos .fila:hover .fila-amazon .pi {
        transform: translate(2px, -2px);
    }
}

.esqueleto {
    height: 66px;
    background: linear-gradient(100deg, rgba(255, 255, 255, 0.03) 30%, rgba(255, 255, 255, 0.08) 50%, rgba(255, 255, 255, 0.03) 70%);
    background-size: 300% 100%;
    animation: brillo 1.4s linear infinite;
}

@keyframes brillo {
    from { background-position: 100% 0; }
    to { background-position: 0 0; }
}


/* PERIFÉRICOS */

.perifericos {
    margin-top: 48px;
}

.perifericos-titulo {
    margin: 0 0 16px;
    color: var(--muted);
    font-size: 13px;
    font-weight: 500;
    letter-spacing: 0.08em;
    text-transform: uppercase;
}

.perifericos-lista {
    grid-template-columns: repeat(3, minmax(0, 1fr));
}


.mas {
    display: flex;
    justify-content: center;
    margin-top: 48px;
}

.aviso {
    text-align: center;
    color: var(--cream-dim);
}


/* MOVIMIENTO REDUCIDO: sin desplazamientos, solo opacidad y color */

@media (prefers-reduced-motion: reduce) {
    .punto::before {
        animation: none;
        opacity: 0;
    }

    .punto,
    .fila,
    .fila-amazon,
    .punto-nombre {
        transition-property: opacity, background-color, color, border-color;
    }

    .punto.activo {
        scale: 1;
    }

    .fila.activo,
    .fila:focus-visible,
    .fila-amazon .pi {
        transform: none !important;
    }

    .esqueleto {
        animation-duration: 3s;
    }
}


/* RESPONSIVE: el plano arriba, la lista debajo */

@media (max-width: 900px) {
    .plano {
        grid-template-columns: 1fr;
    }

    .perifericos-lista {
        grid-template-columns: 1fr 1fr;
    }
}

@media (max-width: 600px) {
    .punto {
        width: 22px;
        height: 22px;
        font-size: 11px;
    }

    .punto-nombre {
        display: none;
    }

    .fila-amazon {
        padding: 7px 11px;
        font-size: 13px;
    }

    .perifericos-lista {
        grid-template-columns: 1fr;
    }
}

</style>
