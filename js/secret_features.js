// =============================================================================
// SECRET FEATURES
// Contiene eventos especiales o funcionalidades ocultas.
// =============================================================================

const SecretFeatures = {
    // Inicializa los listeners necesarios
    init() {
        const btn = document.getElementById('historia-btn');
        if (btn) {
            btn.addEventListener('click', () => {
                this.openModal();
            });
        }
    },

    // Desbloquea la opción de ver la historia mostrando el botón en la barra superior
    unlockMiHistoria() {
        const btn = document.getElementById('historia-btn');
        if (btn) {
            btn.style.display = 'block';
            // Pequeña animación de parpadeo/entrada para llamar la atención sobre el nuevo botón
            btn.style.animation = 'mh-button-unlock-glow 1.5s ease-out 3';
        }
    },

    // Inyecta dinámicamente los estilos CSS del modal si no existen ya
    injectStyles() {
        if (document.getElementById('mi-historia-styles')) return;
        const style = document.createElement('style');
        style.id = 'mi-historia-styles';
        style.innerHTML = `
            /* Animación de entrada y glow para el botón recién desbloqueado */
            @keyframes mh-button-unlock-glow {
                0% { box-shadow: 0 0 0 rgba(0, 243, 255, 0); transform: scale(1); background: rgba(255, 255, 255, 0.3); }
                50% { box-shadow: 0 0 20px rgba(0, 243, 255, 0.8); transform: scale(1.1); background: rgba(0, 243, 255, 0.2); }
                100% { box-shadow: 0 0 0 rgba(0, 243, 255, 0); transform: scale(1); background: rgba(255, 255, 255, 0.3); }
            }

            #mi-historia-modal-backdrop {
                position: fixed;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                background: rgba(0, 0, 0, 0.85);
                backdrop-filter: blur(8px);
                -webkit-backdrop-filter: blur(8px);
                display: none;
                justify-content: center;
                align-items: center;
                z-index: 4000;
                opacity: 0;
                transition: opacity 0.3s ease;
            }

            #mi-historia-modal-backdrop.open {
                opacity: 1;
            }

            .mi-historia-modal {
                width: 90%;
                max-width: 850px;
                height: 80vh;
                max-height: 700px;
                background: linear-gradient(135deg, #001226 0%, #000814 100%);
                border: 4px solid #00f3ff;
                border-radius: 16px;
                box-shadow: 0 0 35px rgba(0, 243, 255, 0.5), inset 0 0 15px rgba(0, 255, 163, 0.1);
                color: #ffffff;
                display: flex;
                flex-direction: column;
                padding: 24px;
                box-sizing: border-box;
                position: relative;
                transform: scale(0.85);
                transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            }

            #mi-historia-modal-backdrop.open .mi-historia-modal {
                transform: scale(1);
            }

            .mi-historia-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                border-bottom: 2px dashed #00f3ff;
                padding-bottom: 12px;
                margin-bottom: 15px;
            }

            .mi-historia-title {
                font-family: 'Press Start 2P', cursive;
                font-size: 1.1em;
                color: #00f3ff;
                text-shadow: 0 0 8px rgba(0, 243, 255, 0.6);
                margin: 0;
            }

            .mi-historia-close {
                background: none;
                border: none;
                color: #ff3300;
                font-size: 1.8em;
                cursor: pointer;
                line-height: 1;
                transition: color 0.2s, transform 0.2s;
                font-family: sans-serif;
                padding: 0;
                margin-top: -5px;
            }

            .mi-historia-close:hover {
                color: #ff6666;
                transform: scale(1.1);
            }

            /* Tabs */
            .mi-historia-tabs {
                display: flex;
                gap: 8px;
                overflow-x: auto;
                padding-bottom: 10px;
                margin-bottom: 15px;
                scrollbar-width: thin;
                scrollbar-color: #00f3ff rgba(0,0,0,0.3);
            }

            .mi-historia-tabs::-webkit-scrollbar {
                height: 6px;
            }
            .mi-historia-tabs::-webkit-scrollbar-track {
                background: rgba(0,0,0,0.3);
            }
            .mi-historia-tabs::-webkit-scrollbar-thumb {
                background: #00f3ff;
                border-radius: 3px;
            }

            .mi-historia-tab {
                background: rgba(0, 85, 255, 0.1);
                border: 2px solid #0055aa;
                color: #00c3ff;
                font-family: 'Press Start 2P', cursive;
                font-size: 0.55em;
                padding: 10px 14px;
                border-radius: 8px;
                cursor: pointer;
                white-space: nowrap;
                transition: all 0.2s ease;
            }

            .mi-historia-tab:hover {
                background: rgba(0, 243, 255, 0.15);
                border-color: #00f3ff;
                box-shadow: 0 0 10px rgba(0, 243, 255, 0.3);
                color: #ffffff;
            }

            .mi-historia-tab.active {
                background: #0055aa;
                border-color: #00f3ff;
                color: #ffffff;
                box-shadow: 0 0 12px rgba(0, 243, 255, 0.5);
            }

            /* Content Pane */
            .mi-historia-pane {
                flex: 1;
                overflow-y: auto;
                padding-right: 8px;
                scrollbar-width: thin;
                scrollbar-color: #00f3ff rgba(0, 18, 38, 0.6);
            }

            .mi-historia-pane::-webkit-scrollbar {
                width: 8px;
            }
            .mi-historia-pane::-webkit-scrollbar-track {
                background: rgba(0, 18, 38, 0.6);
                border-radius: 4px;
            }
            .mi-historia-pane::-webkit-scrollbar-thumb {
                background: #00f3ff;
                border-radius: 4px;
            }

            /* Sections styling inside pane */
            .mi-historia-pane h3 {
                font-family: 'Press Start 2P', cursive;
                font-size: 0.75em;
                color: #ffcc00;
                margin-top: 24px;
                margin-bottom: 12px;
                line-height: 1.4;
                text-shadow: 0 0 5px rgba(255, 204, 0, 0.4);
                border-left: 3px solid #ffcc00;
                padding-left: 8px;
            }

            .mi-historia-pane h3:first-child {
                margin-top: 10px;
            }

            .mi-historia-pane p {
                font-family: system-ui, -apple-system, sans-serif;
                font-size: 0.95em;
                line-height: 1.6;
                color: #e0f7fa;
                margin-top: 0;
                margin-bottom: 14px;
                text-align: justify;
            }

            .mi-historia-pane p strong {
                color: #00f3ff;
            }

            .mi-historia-img-wrapper {
                display: flex;
                flex-direction: column;
                align-items: center;
                margin: 20px 0;
                gap: 8px;
            }

            .mi-historia-img {
                max-width: 100%;
                max-height: 320px;
                border: 3px solid #00f3ff;
                border-radius: 8px;
                box-shadow: 0 4px 15px rgba(0, 243, 255, 0.3);
                transition: transform 0.3s ease, box-shadow 0.3s ease;
                object-fit: contain;
                background: rgba(0,0,0,0.4);
            }

            .mi-historia-img:hover {
                transform: scale(1.02);
                box-shadow: 0 6px 20px rgba(0, 243, 255, 0.5);
            }

            .mi-historia-img-alt {
                font-size: 0.75em;
                color: #88c0d0;
                font-family: sans-serif;
                font-style: italic;
                text-align: center;
            }

            /* Responsive adjustment */
            @media (max-width: 600px) {
                .mi-historia-modal {
                    padding: 16px;
                    height: 85vh;
                }
                .mi-historia-title {
                    font-size: 0.9em;
                }
                .mi-historia-tab {
                    padding: 8px 10px;
                    font-size: 0.5em;
                }
                .mi-historia-pane h3 {
                    font-size: 0.7em;
                }
                .mi-historia-pane p {
                    font-size: 0.85em;
                }
                .mi-historia-img {
                    max-height: 200px;
                }
            }
        `;
        document.head.appendChild(style);
    },

    // Construye el modal en el DOM
    buildModal() {
        this.injectStyles();
        
        const backdrop = document.createElement('div');
        backdrop.id = 'mi-historia-modal-backdrop';
        backdrop.setAttribute('aria-hidden', 'true');
        
        // Generar HTML de pestañas/tabs a partir de MI_HISTORIA_CONTENT
        let tabsHtml = '';
        if (typeof MI_HISTORIA_CONTENT !== 'undefined' && MI_HISTORIA_CONTENT.categories) {
            MI_HISTORIA_CONTENT.categories.forEach(cat => {
                tabsHtml += `<button class="mi-historia-tab" data-id="${cat.id}">${cat.title}</button>`;
            });
        }
        
        backdrop.innerHTML = `
            <div class="mi-historia-modal" role="dialog" aria-modal="true" aria-labelledby="mi-historia-title-id">
                <div class="mi-historia-header">
                    <h2 class="mi-historia-title" id="mi-historia-title-id">${typeof MI_HISTORIA_CONTENT !== 'undefined' ? MI_HISTORIA_CONTENT.title : 'Mi Historia'}</h2>
                    <button class="mi-historia-close" id="close-mi-historia">&times;</button>
                </div>
                <div class="mi-historia-tabs">
                    ${tabsHtml}
                </div>
                <div class="mi-historia-pane">
                    <!-- Contenido renderizado dinámicamente -->
                </div>
            </div>
        `;
        
        document.body.appendChild(backdrop);
        
        // Listeners para cerrar
        document.getElementById('close-mi-historia').addEventListener('click', () => {
            this.closeModal();
        });
        
        backdrop.addEventListener('click', (e) => {
            if (e.target.id === 'mi-historia-modal-backdrop') {
                this.closeModal();
            }
        });
        
        // Listeners para pestañas
        const tabButtons = backdrop.querySelectorAll('.mi-historia-tab');
        tabButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                this.renderCategory(btn.dataset.id);
            });
        });
        
        // Renderizar la primera categoría por defecto
        if (typeof MI_HISTORIA_CONTENT !== 'undefined' && MI_HISTORIA_CONTENT.categories && MI_HISTORIA_CONTENT.categories.length > 0) {
            this.renderCategory(MI_HISTORIA_CONTENT.categories[0].id);
        }
    },

    // Renderiza el contenido de una categoría específica en el panel del modal
    renderCategory(categoryId) {
        const pane = document.querySelector('.mi-historia-pane');
        if (!pane) return;
        
        pane.innerHTML = '';
        
        if (typeof MI_HISTORIA_CONTENT === 'undefined' || !MI_HISTORIA_CONTENT.categories) return;
        
        const category = MI_HISTORIA_CONTENT.categories.find(c => c.id === categoryId);
        if (!category) return;
        
        category.sections.forEach(sec => {
            if (sec.type === 'heading') {
                const h3 = document.createElement('h3');
                h3.textContent = sec.text;
                pane.appendChild(h3);
            } else if (sec.type === 'paragraph') {
                const p = document.createElement('p');
                // Soporte para negrita markdown simple **texto**
                p.innerHTML = sec.text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
                pane.appendChild(p);
            } else if (sec.type === 'image') {
                const wrapper = document.createElement('div');
                wrapper.className = 'mi-historia-img-wrapper';
                
                const img = document.createElement('img');
                img.className = 'mi-historia-img';
                img.src = sec.url;
                img.alt = sec.alt || '';
                
                wrapper.appendChild(img);
                
                if (sec.alt) {
                    const altText = document.createElement('div');
                    altText.className = 'mi-historia-img-alt';
                    altText.textContent = sec.alt;
                    wrapper.appendChild(altText);
                }
                
                pane.appendChild(wrapper);
            }
        });
        
        // Actualizar clase activa de los botones
        const tabs = document.querySelectorAll('.mi-historia-tab');
        tabs.forEach(tab => {
            if (tab.dataset.id === categoryId) {
                tab.classList.add('active');
            } else {
                tab.classList.remove('active');
            }
        });
        
        // Reiniciar scroll del panel
        pane.scrollTop = 0;
    },

    // Abre el modal con transición suave
    openModal() {
        let backdrop = document.getElementById('mi-historia-modal-backdrop');
        if (!backdrop) {
            this.buildModal();
            backdrop = document.getElementById('mi-historia-modal-backdrop');
        }
        
        backdrop.style.display = 'flex';
        // Forzar reflow para que el navegador registre el display antes de la transición
        backdrop.offsetHeight;
        
        backdrop.classList.add('open');
        backdrop.setAttribute('aria-hidden', 'false');
    },

    // Cierra el modal con transición suave
    closeModal() {
        const backdrop = document.getElementById('mi-historia-modal-backdrop');
        if (backdrop) {
            backdrop.classList.remove('open');
            backdrop.setAttribute('aria-hidden', 'true');
            
            // Oculta el display: none solo después de que termine la animación
            setTimeout(() => {
                if (!backdrop.classList.contains('open')) {
                    backdrop.style.display = 'none';
                }
            }, 300);
        }
    }
};

// Autoregistro al cargar la página
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => SecretFeatures.init());
} else {
    SecretFeatures.init();
}
