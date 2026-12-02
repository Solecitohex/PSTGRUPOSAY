// 1. Menú móvil desplegable
const btnMenu = document.getElementById('btnMenu');
const listaMenu = document.getElementById('listaMenu');
const btnInicio = document.getElementById('btnInicio');

btnMenu.addEventListener('click', () => {
    listaMenu.classList.toggle('activo');
});

window.addEventListener('scroll', () => {
    btnInicio.classList.toggle('visible', window.scrollY > 300);
}, { passive: true });

btnInicio.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Cerrar el menú automáticamente al hacer clic en una opción (en dispositivos móviles)
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => listaMenu.classList.remove('activo'));
});

// Reproducir nuevamente la bienvenida
const bienvenida = document.getElementById('bienvenida');
const btnBienvenida = document.getElementById('btnBienvenida');

btnBienvenida.addEventListener('click', () => {
    bienvenida.classList.remove('activa');
    void bienvenida.offsetWidth;
    bienvenida.classList.add('activa');
});

// 2. Filtro de la Galería de Evidencias
function filtrarGaleria(categoria, boton) {
    document.querySelectorAll('.btn-filtro').forEach(b => b.classList.remove('activo'));
    boton.classList.add('activo');

    const items = document.querySelectorAll('.galeria-item');
    items.forEach(item => {
        if (categoria === 'todas' || item.getAttribute('data-categoria') === categoria) {
            item.style.display = 'block';
        } else {
            item.style.display = 'none';
        }
    });

    document.querySelectorAll('.galeria-fase').forEach(fase => {
        const tieneElementosVisibles = Array.from(fase.querySelectorAll('.galeria-item'))
            .some(item => item.style.display !== 'none');
        fase.style.display = tieneElementosVisibles ? 'block' : 'none';
    });
}

// 3. Modal visor de imágenes con descripción ampliada
const modal = document.getElementById('visorModal');
const imgAmpliada = document.getElementById('imagenAmpliada');
const textoModal = document.getElementById('textoModal');
const cerrarModal = document.getElementById('cerrarModal');

document.querySelectorAll('.galeria-item').forEach(item => {
    item.addEventListener('click', () => {
        const img = item.querySelector('img');
        const leyenda = item.querySelector('.pie-foto').textContent;
        modal.style.display = 'flex';
        imgAmpliada.src = img.src;
        imgAmpliada.alt = img.alt;
        textoModal.textContent = leyenda;
    });
});

document.querySelectorAll('.fase2-figura img, .mantenimiento-fotos img, .diagnostico-fotos img, .recuperacion-fotos img').forEach(img => {
    img.addEventListener('click', () => {
        const leyenda = img.closest('figure').querySelector('figcaption').textContent;
        modal.style.display = 'flex';
        imgAmpliada.src = img.src;
        imgAmpliada.alt = img.alt;
        textoModal.textContent = leyenda;
    });
});

cerrarModal.addEventListener('click', () => modal.style.display = 'none');

modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.style.display = 'none';
});

// 4. Mostrar u ocultar la imagen interna de la FASE II
const btnImagenInterna = document.getElementById('btnImagenInterna');
const imagenInterna = document.getElementById('imagenInterna');

btnImagenInterna.addEventListener('click', () => {
    const estaOculta = imagenInterna.hidden;
    imagenInterna.hidden = !estaOculta;
    btnImagenInterna.textContent = estaOculta ? 'Ocultar imagen' : 'Mostrar imagen';
    btnImagenInterna.setAttribute('aria-expanded', String(estaOculta));
});

// Mostrar u ocultar la fotografía de la beneficiaria
const btnFotoBeneficiaria = document.getElementById('btnFotoBeneficiaria');
const fotoBeneficiaria = document.getElementById('fotoBeneficiaria');

btnFotoBeneficiaria.addEventListener('click', () => {
    const estaOculta = fotoBeneficiaria.hidden;
    fotoBeneficiaria.hidden = !estaOculta;
    btnFotoBeneficiaria.textContent = estaOculta ? 'Ocultar imagen' : 'Mostrar imagen';
    btnFotoBeneficiaria.setAttribute('aria-expanded', String(estaOculta));
});

// 5. Mostrar u ocultar las fotos del mantenimiento físico
const btnFotosMantenimiento = document.getElementById('btnFotosMantenimiento');
const fotosMantenimiento = document.getElementById('fotosMantenimiento');

btnFotosMantenimiento.addEventListener('click', () => {
    const estanOcultas = fotosMantenimiento.hidden;
    fotosMantenimiento.hidden = !estanOcultas;
    btnFotosMantenimiento.textContent = estanOcultas ? 'Ocultar imágenes' : 'Mostrar imágenes';
    btnFotosMantenimiento.setAttribute('aria-expanded', String(estanOcultas));
});

// 6. Mostrar u ocultar las fotos del mantenimiento lógico
const btnFotosLogico = document.getElementById('btnFotosLogico');
const fotosLogico = document.getElementById('fotosLogico');

btnFotosLogico.addEventListener('click', () => {
    const estanOcultas = fotosLogico.hidden;
    fotosLogico.hidden = !estanOcultas;
    btnFotosLogico.textContent = estanOcultas ? 'Ocultar imágenes' : 'Mostrar imágenes';
    btnFotosLogico.setAttribute('aria-expanded', String(estanOcultas));
});

// 7. Mostrar u ocultar las fotos del diagnóstico
const btnFotosDiagnostico = document.getElementById('btnFotosDiagnostico');
const fotosDiagnostico = document.getElementById('fotosDiagnostico');

btnFotosDiagnostico.addEventListener('click', () => {
    const estanOcultas = fotosDiagnostico.hidden;
    fotosDiagnostico.hidden = !estanOcultas;
    btnFotosDiagnostico.textContent = estanOcultas ? 'Ocultar imágenes' : 'Mostrar imágenes';
    btnFotosDiagnostico.setAttribute('aria-expanded', String(estanOcultas));
});

// 8. Mostrar u ocultar las fotos de recuperación del equipo
const btnFotosRecuperacion = document.getElementById('btnFotosRecuperacion');
const fotosRecuperacion = document.getElementById('fotosRecuperacion');

btnFotosRecuperacion.addEventListener('click', () => {
    const estanOcultas = fotosRecuperacion.hidden;
    fotosRecuperacion.hidden = !estanOcultas;
    btnFotosRecuperacion.textContent = estanOcultas ? 'Ocultar imágenes' : 'Mostrar imágenes';
    btnFotosRecuperacion.setAttribute('aria-expanded', String(estanOcultas));
});