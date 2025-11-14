document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. REFERENCIAS DE BARRA LATERAL IZQUIERDA (HISTORIAL) ---
    // Usamos el ID 'history-sidebar' que es el que se usa en el HTML corregido
    const historySidebar = document.getElementById('history-sidebar');
    const menuToggleIcon = document.querySelector('.menu-toggle-icon');

    // --- 2. REFERENCIAS DE BARRA LATERAL DERECHA (PERFILES) ---
    const profileButton = document.getElementById('open-profiles-sidebar'); 
    const profileSidebar = document.getElementById('profile-sidebar'); 

    // --- 3. REFERENCIAS DE CHAT ---
    // Aseguramos que el HTML tiene los IDs 'send-button' y 'chat-input'
    const sendButton = document.getElementById('send-button');
    const chatInput = document.getElementById('chat-input');
    const chatArea = document.getElementById('chat-area');
    const welcomeMessage = document.getElementById('welcome-message');

    // --- 3. Barra arriba al inicio ---
    const inputBar = document.querySelector(".chat-input-container-fixed");
    inputBar.classList.add("input-up");



    // ===========================================
    // FUNCIÓN DE ENVÍO DE MENSAJE (Duplicada eliminada)
    // ===========================================
function sendMessage() {
    const messageText = chatInput.value.trim();

    if (messageText !== "") {

        // 1. CERRAR LA BARRA LATERAL (Si quieres mantener esta función)
        if (historySidebar && historySidebar.classList.contains('open')) {
            historySidebar.classList.remove('open');
        }

        // 2. OCULTAR EL MENSAJE DE BIENVENIDA
        if (welcomeMessage) {
            welcomeMessage.style.display = 'none';
        }

        // 3. BAJAR LA BARRA CUANDO SE ENVÍA EL PRIMER MENSAJE ---
        if (inputBar.classList.contains("input-up")) {
            inputBar.classList.remove("input-up");
        }

        // 4. MOSTRAR EL MENSAJE EN EL ÁREA DE CHAT
        const messageElement = document.createElement('div');
        messageElement.classList.add('chat-message', 'user-message');
        messageElement.innerHTML = `<p>${messageText}</p>`;

        if (chatArea) {
            chatArea.appendChild(messageElement);
        }

        // 5. Limpiar el input
        chatInput.value = '';

        // 6. Desplazar hacia el último mensaje (SCROLL AUTOMÁTICO)
        if (chatArea) {
            chatArea.scrollTop = chatArea.scrollHeight;
        }
    }
}


    // ==========================================================
    // === LÓGICA DE BARRAS LATERALES ===
    // ==========================================================

    // Toggle Barra IZQUIERDA (Historial)
    function toggleHistorySidebar() {
        if (historySidebar) {
            historySidebar.classList.toggle('open');
        }
    }
    
    if (menuToggleIcon) {
        menuToggleIcon.addEventListener('click', toggleHistorySidebar);
    }
    
    // Toggle Barra DERECHA (Perfiles)
    if (profileButton && profileSidebar) {
        profileButton.addEventListener('click', function(e) {
            e.preventDefault(); 
            profileSidebar.classList.toggle('active'); 
        });

        // Cierre al hacer clic fuera
        document.body.addEventListener('click', function(e) {
            if (profileSidebar.classList.contains('active')) {
                const clickedOutsideSidebar = !profileSidebar.contains(e.target);
                const clickedOutsideButton = !profileButton.contains(e.target);

                if (clickedOutsideSidebar && clickedOutsideButton) {
                    profileSidebar.classList.remove('active');
                }
            }
        }, true); 
    }


    // ==========================================================
    // === ASIGNACIÓN DE EVENTOS DEL CHAT ===
    // ==========================================================
    if (sendButton) {
        sendButton.addEventListener('click', sendMessage);
    }

    if (chatInput) {
        chatInput.addEventListener('keypress', function (e) {
            if (e.key === 'Enter') {
                e.preventDefault(); 
                sendMessage();
            }
        });
    }
});