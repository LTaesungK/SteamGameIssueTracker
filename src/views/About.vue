<template>
        <main class="about-page">
            <div class="panel reports-panel about-panel">
                                <h1>About</h1>
                                <div class="about-text-box">
                                    <p style="white-space: pre-line">{{ settings.aboutText }}</p>
                                </div>
                                <div class="steam-link-wrap">
                                    <template v-if="steamUrl">
                                        <a :href="steamUrl" class="btn steam-link" target="_blank" rel="noopener noreferrer" aria-label="Open Steam game page">
                                            <span class="material-icons icon">open_in_new</span>
                                            <span>View on Steam</span>
                                        </a>
                                    </template>
                                    <template v-else>
                                        <p class="no-url">No Steam game page configured yet.</p>
                                    </template>
                                </div>
            </div>
        </main>
</template>

<script setup>
import { useSettings } from '../stores/settings.js'
import { computed } from 'vue'
const { settings } = useSettings()
const steamUrl = computed(()=> settings.value?.steamGameUrl || '')
</script>

<style lang="scss" scoped>
.about-page {
        display: flex;
        flex-direction: column;
        align-items: center;
        min-height: 100%;
        padding-top: 1rem;
        position: relative;
        z-index: 1;
        width: 100%;
        box-sizing: border-box;
        gap: 1.25rem;
}

.panel.reports-panel {
    background: rgba(255,255,255,0.12);
    padding: 1.25rem 1.5rem;
    border-radius: 12px;
    width: 100%;
    max-width: 900px;
    backdrop-filter: blur(4px);
    box-sizing: border-box;
    color: #e6e6e6;
}

.about-panel h1 { margin-bottom: .5rem; text-align: center; width: 100%; color: var(--heading-color,#f5f5f5); }
.about-panel p { color: #d7d7d7; line-height: 1.5; }

/* Inner grey box for improved readability */
.about-text-box {
    background: rgba(28,28,28,0.9);
    border: 1px solid rgba(255,255,255,0.14);
    border-radius: 10px;
    padding: 1rem 1.15rem 1.1rem;
    box-shadow: 0 2px 6px rgba(0,0,0,0.35);
    backdrop-filter: blur(2px);
    -webkit-backdrop-filter: blur(2px);
    max-width: 100%;
    font-size: 0.95rem;
    line-height: 1.5;
}

.about-text-box p { margin: 0; }

.steam-link-wrap { margin-top: 1.25rem; display: flex; flex-direction: column; gap: .6rem; }
.btn.steam-link { display: inline-flex; align-items: center; gap: .5rem; background: #171a21; color: #fff; padding: .65rem 1rem; border-radius: 8px; font-weight: 600; font-size: .9rem; text-decoration: none; border: 1px solid #2a2e37; box-shadow: 0 2px 6px rgba(0,0,0,.4); }
.btn.steam-link:hover { background: #1b2029; }
.btn.steam-link:active { transform: translateY(1px); }
.btn.steam-link .icon { font-size: 20px; }
.no-url { font-size: .85rem; opacity: .75; font-style: italic; }
</style>