const servicesData = [
    {
        id: 'garrafon-chico',
        title: 'Garrafón Chico (11L)',
        desc: 'Formato ideal para espacios reducidos, misma calidad alcalina excepcional. Agua pura y balanceada para tu día a día.',
        category: 'Alkalina',
        price: 'Consultar Precio',
        image: "data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'%3E%3Cdefs%3E%3ClinearGradient id='bg' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' stop-color='%234a148c' /%3E%3Cstop offset='100%25' stop-color='%231565c0' /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='400' height='300' fill='url(%23bg)' /%3E%3Cpath d='M0,250 Q100,200 200,250 T400,250 L400,300 L0,300 Z' fill='%2300bcd4' opacity='0.3'/%3E%3Cpath d='M0,270 Q100,220 200,270 T400,270 L400,300 L0,300 Z' fill='%2300bcd4' opacity='0.5'/%3E%3Ctext x='200' y='160' font-family='sans-serif' font-size='48' font-weight='800' fill='%23ffffff' text-anchor='middle' letter-spacing='4'%3EALKAVIDA%3C/text%3E%3Ctext x='200' y='200' font-family='sans-serif' font-size='16' fill='%23e0e0e0' text-anchor='middle' letter-spacing='2'%3EGARRAFÓN CHICO%3C/text%3E%3C/svg%3E"
    },
    {
        id: 'garrafon-grande',
        title: 'Garrafón Grande (19L)',
        desc: 'Agua purificada y alcalinizada de calidad premium. Equilibrio perfecto para tu cuerpo y salud en tu hogar.',
        category: 'Alkalina',
        price: 'Consultar Precio',
        image: "data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'%3E%3Cdefs%3E%3ClinearGradient id='bg' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' stop-color='%234a148c' /%3E%3Cstop offset='100%25' stop-color='%231565c0' /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='400' height='300' fill='url(%23bg)' /%3E%3Cpath d='M0,250 Q100,200 200,250 T400,250 L400,300 L0,300 Z' fill='%2300bcd4' opacity='0.3'/%3E%3Cpath d='M0,270 Q100,220 200,270 T400,270 L400,300 L0,300 Z' fill='%2300bcd4' opacity='0.5'/%3E%3Ctext x='200' y='160' font-family='sans-serif' font-size='48' font-weight='800' fill='%23ffffff' text-anchor='middle' letter-spacing='4'%3EALKAVIDA%3C/text%3E%3Ctext x='200' y='200' font-family='sans-serif' font-size='16' fill='%23e0e0e0' text-anchor='middle' letter-spacing='2'%3EGARRAFÓN GRANDE%3C/text%3E%3C/svg%3E"
    },
    {
        id: 'paquete-21',
        title: 'Paquete 21 de ½ Litro',
        desc: 'Para llevar contigo a todas partes. Hidratación constante y fresca para toda tu familia.',
        category: 'Paquetes',
        price: 'Consultar Precio',
        image: "data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'%3E%3Cdefs%3E%3ClinearGradient id='bg' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' stop-color='%234a148c' /%3E%3Cstop offset='100%25' stop-color='%231565c0' /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='400' height='300' fill='url(%23bg)' /%3E%3Cpath d='M0,250 Q100,200 200,250 T400,250 L400,300 L0,300 Z' fill='%2300bcd4' opacity='0.3'/%3E%3Cpath d='M0,270 Q100,220 200,270 T400,270 L400,300 L0,300 Z' fill='%2300bcd4' opacity='0.5'/%3E%3Ctext x='200' y='160' font-family='sans-serif' font-size='48' font-weight='800' fill='%23ffffff' text-anchor='middle' letter-spacing='4'%3EALKAVIDA%3C/text%3E%3Ctext x='200' y='200' font-family='sans-serif' font-size='16' fill='%23e0e0e0' text-anchor='middle' letter-spacing='2'%3EPAQUETE 21 MEDIO LT%3C/text%3E%3C/svg%3E"
    },
    {
        id: 'presentacion-10l',
        title: 'Presentación 10 Litros',
        desc: 'Mayor capacidad y conveniencia. Perfecto para mantenerte hidratado en reuniones largas.',
        category: 'Paquetes',
        price: 'Consultar Precio',
        image: "data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'%3E%3Cdefs%3E%3ClinearGradient id='bg' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' stop-color='%234a148c' /%3E%3Cstop offset='100%25' stop-color='%231565c0' /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='400' height='300' fill='url(%23bg)' /%3E%3Cpath d='M0,250 Q100,200 200,250 T400,250 L400,300 L0,300 Z' fill='%2300bcd4' opacity='0.3'/%3E%3Cpath d='M0,270 Q100,220 200,270 T400,270 L400,300 L0,300 Z' fill='%2300bcd4' opacity='0.5'/%3E%3Ctext x='200' y='160' font-family='sans-serif' font-size='48' font-weight='800' fill='%23ffffff' text-anchor='middle' letter-spacing='4'%3EALKAVIDA%3C/text%3E%3Ctext x='200' y='200' font-family='sans-serif' font-size='16' fill='%23e0e0e0' text-anchor='middle' letter-spacing='2'%3EPRESENTACIÓN 10 LITROS%3C/text%3E%3C/svg%3E"
    },
    {
        id: 'paquete-10-medio',
        title: 'Paquete 10 de ½ Litro',
        desc: 'El tamaño ideal para un consumo práctico y rápido, garantizando siempre frescura.',
        category: 'Paquetes',
        price: 'Consultar Precio',
        image: "data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'%3E%3Cdefs%3E%3ClinearGradient id='bg' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' stop-color='%234a148c' /%3E%3Cstop offset='100%25' stop-color='%231565c0' /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='400' height='300' fill='url(%23bg)' /%3E%3Cpath d='M0,250 Q100,200 200,250 T400,250 L400,300 L0,300 Z' fill='%2300bcd4' opacity='0.3'/%3E%3Cpath d='M0,270 Q100,220 200,270 T400,270 L400,300 L0,300 Z' fill='%2300bcd4' opacity='0.5'/%3E%3Ctext x='200' y='160' font-family='sans-serif' font-size='48' font-weight='800' fill='%23ffffff' text-anchor='middle' letter-spacing='4'%3EALKAVIDA%3C/text%3E%3Ctext x='200' y='200' font-family='sans-serif' font-size='16' fill='%23e0e0e0' text-anchor='middle' letter-spacing='2'%3EPAQUETE 10 MEDIO LT%3C/text%3E%3C/svg%3E"
    }
];

document.addEventListener('DOMContentLoaded', () => {
    // --- Editable Mode State & Logic ---
    let isEditing = false;
    const editToggleBtn = document.getElementById('editToggleBtn');
    const toast = document.getElementById('editNotification');
    const logoImg = document.querySelector('.logo img');
    const logoUpload = document.getElementById('logoUpload');
    const scienceMediaContainer = document.getElementById('scienceMediaContainer');
    const scienceImage = document.getElementById('scienceImage');
    const scienceUpload = document.getElementById('scienceUpload');

    // Create a global file input for product images
    const productImgUpload = document.createElement('input');
    productImgUpload.type = 'file';
    productImgUpload.accept = 'image/*';
    productImgUpload.style.display = 'none';
    document.body.appendChild(productImgUpload);
    let currentEditingProductImg = null;

    function toggleEditableMode(active) {
        document.querySelectorAll('[data-editable]').forEach(el => {
            el.setAttribute('contenteditable', active);
        });

        if (active) {
            if (logoImg) {
                logoImg.style.outline = '2px dashed var(--accent-cyan)';
                logoImg.style.cursor = 'pointer';
            }
            if (scienceMediaContainer) scienceMediaContainer.classList.add('editable-mode');

            document.querySelectorAll('.card-img-placeholder').forEach(img => {
                img.style.outline = '2px dashed var(--accent-cyan)';
                img.style.cursor = 'pointer';
            });
        } else {
            if (logoImg) {
                logoImg.style.outline = 'none';
                logoImg.style.cursor = 'default';
            }
            if (scienceMediaContainer) scienceMediaContainer.classList.remove('editable-mode');

            document.querySelectorAll('.card-img-placeholder').forEach(img => {
                img.style.outline = 'none';
                img.style.cursor = 'default';
            });
        }
    }

    const grid = document.getElementById('servicesGrid');

    function renderServices() {
        grid.innerHTML = servicesData.map(service => `
            <div class="card">
                <div class="card-header">
                    <div class="icon">
                        <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"></path>
                        </svg>
                    </div>
                    <span class="category" data-editable>${service.category}</span>
                </div>
                <div class="card-img-container">
                    <img src="${service.image}" alt="${service.title}" class="card-img-placeholder" id="img-${service.id}">
                </div>
                <h3 class="card-title" data-editable>${service.title}</h3>
                <p class="card-desc" data-editable>${service.desc}</p>
                <div class="card-footer">
                    <span style="font-weight: 700; color: var(--accent-purple);" data-editable>${service.price}</span>
                    <button class="nav-btn reserve-btn" data-product="${service.title}" style="padding: 0.4rem 1rem; font-size: 0.85rem; border-width: 1px;">Reservar</button>
                </div>
            </div>
        `).join('');

        // Apply hover effects
        document.querySelectorAll('.card').forEach(card => {
            card.addEventListener('mousemove', e => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                card.style.setProperty('--mouse-x', `${x}px`);
                card.style.setProperty('--mouse-y', `${y}px`);
            });
        });

        // Add event listeners for product image editing
        document.querySelectorAll('.card-img-placeholder').forEach(img => {
            img.addEventListener('click', (e) => {
                if (isEditing) {
                    currentEditingProductImg = e.target;
                    productImgUpload.click();
                }
            });
        });

        // Modal Logic
        const modal = document.getElementById('reservationModal');
        const closeModalBtn = document.getElementById('closeModalBtn');
        const modalProductName = document.getElementById('modalProductName');
        const reservationForm = document.getElementById('reservationForm');
        const successMessage = document.getElementById('successMessage');

        document.querySelectorAll('.reserve-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                if (isEditing) {
                    toast.textContent = 'En modo edición no se pueden hacer reservas.';
                    toast.classList.add('show');
                    setTimeout(() => toast.classList.remove('show'), 3000);
                    return;
                }
                const product = e.target.getAttribute('data-product');
                modalProductName.textContent = product;
                reservationForm.reset();
                reservationForm.style.display = 'block';
                successMessage.classList.add('hidden');
                modal.classList.remove('hidden');
            });
        });

        closeModalBtn.addEventListener('click', () => {
            modal.classList.add('hidden');
        });

        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.add('hidden');
            }
        });

        reservationForm.addEventListener('submit', (e) => {
            e.preventDefault();
            // Simulating success
            reservationForm.style.display = 'none';
            successMessage.classList.remove('hidden');
            setTimeout(() => {
                modal.classList.add('hidden');
            }, 3000);
        });

        // Re-apply contenteditable if editing is active
        if (isEditing) toggleEditableMode(true);
    }

    productImgUpload.addEventListener('change', (e) => {
        if (e.target.files && e.target.files[0] && currentEditingProductImg) {
            const file = e.target.files[0];
            currentEditingProductImg.src = URL.createObjectURL(file);
            productImgUpload.value = ''; // Reset input
        }
    });

    // Initial render
    renderServices();

    // --- Editable Mode Event Listeners ---

    editToggleBtn.addEventListener('click', () => {
        isEditing = !isEditing;

        if (isEditing) {
            editToggleBtn.classList.add('active');
            editToggleBtn.textContent = 'Guardar Cambios';
            toast.textContent = '¡Modo Edición Activado! Haz clic en textos, en el logo o en la foto grande para modificarlos.';
            toast.classList.add('show');
            setTimeout(() => toast.classList.remove('show'), 3000);
        } else {
            editToggleBtn.classList.remove('active');
            editToggleBtn.textContent = 'Activar Edición';
            toast.textContent = 'Cambios Guardados Temporalmente';
            toast.classList.add('show');
            setTimeout(() => toast.classList.remove('show'), 2000);
        }

        toggleEditableMode(isEditing);
    });

    logoImg.addEventListener('click', () => {
        if (isEditing) {
            logoUpload.click();
        }
    });

    logoUpload.addEventListener('change', (e) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            logoImg.src = URL.createObjectURL(file);
        }
    });

    if (scienceMediaContainer && scienceUpload) {
        scienceMediaContainer.addEventListener('click', () => {
            if (isEditing) {
                scienceUpload.click();
            }
        });

        scienceUpload.addEventListener('change', (e) => {
            if (e.target.files && e.target.files[0]) {
                const file = e.target.files[0];
                const fileURL = URL.createObjectURL(file);

                // If the user uploaded a video, we could replace the img tag with a video tag here
                // For now, let's inject it into the image src directly
                // Modern browsers can render some simple video paths in img, but to be fully robust we would create a <video> element
                if (file.type.startsWith('video/')) {
                    scienceMediaContainer.innerHTML = `
                        <video autoplay loop muted playsinline class="editable-image" id="scienceImage">
                            <source src="${fileURL}" type="${file.type}">
                        </video>
                        <input type="file" id="scienceUpload" accept="image/*,video/*" style="display: none;">
                        <div class="media-overlay"><span>Click para Cambiar Multimedia</span></div>
                    `;
                    // re-bind events
                    const newUpload = document.getElementById('scienceUpload');
                    scienceMediaContainer.addEventListener('click', () => { if (isEditing) newUpload.click(); });
                } else {
                    scienceImage.src = fileURL;
                }
            }
        });
    }
});