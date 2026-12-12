<template>
    <section id="comunidad" class="section" aria-labelledby="comunidad-title">

        <header v-reveal:titulo class="section-head">
            <span class="eyebrow">Comunidad</span>
            <h2 id="comunidad-title" class="display">Únete a la comunidad.</h2>
            <p class="lead">
                Enseña tu setup, pide consejo, habla conmigo y participa en los
                próximos vídeos del canal.
            </p>
        </header>

        <div class="redes">
            <div v-for="red in redes" :key="red.id" v-reveal class="red-card">
                <div class="red-info">
                    <div class="red-icon" :class="red.id" aria-hidden="true">
                        <i :class="['pi', red.icono]"></i>
                    </div>

                    <div>
                        <h3>{{ red.titulo }}</h3>
                        <p>{{ red.texto }}</p>
                    </div>
                </div>

                <a
                    :href="red.url"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="btn"
                    :aria-label="`${red.accion} en ${red.nombre} (se abre en otra pestaña)`"
                >
                    {{ red.accion }}
                    <span class="btn-arrow" aria-hidden="true"><i class="pi pi-arrow-right"></i></span>
                </a>
            </div>
        </div>

    </section>
</template>


<script>
export default {
    name: 'ComunidadRedes',

    data() {
        return {
            redes: [
                {
                    id: 'discord',
                    nombre: 'Discord',
                    icono: 'pi-discord',
                    titulo: 'Discord del canal',
                    texto: 'La comunidad de kiney',
                    accion: 'Unirse',
                    url: 'https://discord.gg/qhyuPM7cN'
                },
                {
                    id: 'tiktok',
                    nombre: 'TikTok',
                    icono: 'pi-tiktok',
                    titulo: 'TikTok',
                    texto: '@k1ney · vídeos cortos del setup',
                    accion: 'Seguir',
                    url: 'https://www.tiktok.com/@k1ney'
                }
            ]
        }
    }
}
</script>


<style scoped>
.red-card {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 24px;

    padding: 28px 28px 28px 32px;

    background: var(--glass-fill);
    -webkit-backdrop-filter: var(--glass-blur);
    backdrop-filter: var(--glass-blur);
    border: 1px solid var(--glass-edge);
    box-shadow: var(--glass-shadow);
    border-radius: var(--r-card);

    transition:
        transform var(--base) var(--ease),
        border-color var(--base) var(--ease);
}

@media (hover: hover) and (pointer: fine) {
    .red-card:hover {
        transform: translateY(-2px);
        border-color: rgba(255, 255, 255, 0.32);
    }
}

.red-info {
    display: flex;
    align-items: center;
    gap: 18px;
}

.red-icon {
    display: grid;
    place-items: center;

    width: 56px;
    height: 56px;
    flex-shrink: 0;

    border-radius: 16px;

    color: #fff;
    font-size: 26px;
}

.red-icon.discord {
    background: var(--discord);
}

/* TikTok: negro con el borde cian/rosa de su logo, en pequeño */
.red-icon.tiktok {
    background: #000;
    box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.14), -2px -2px 0 -1px #25f4ee, 2px 2px 0 -1px #fe2c55;
}

.redes {
    display: grid;
    gap: 16px;
    max-width: 760px;
    margin: 0 auto;
}

.red-info h3 {
    margin: 0;
    font-size: 20px;
    font-weight: 600;
    letter-spacing: -0.025em;
}

.red-info p {
    margin: 2px 0 0;
    color: var(--muted);
    font-size: 14px;
}

@media (max-width: 600px) {
    .red-card {
        flex-direction: column;
        align-items: flex-start;
        padding: 24px;
    }
}
</style>
