const formContacto = document.getElementById('formContacto');
const btnEnviar = document.getElementById('btnEnviar');
const estadoEnvio = document.getElementById('estadoEnvio');


const ACCESS_KEY = 'bd43f728-ecad-4d58-bbc3-d24381adb949'; 

formContacto.addEventListener('submit', async (e) => {
    e.preventDefault();

    btnEnviar.disabled = true;
    btnEnviar.textContent = 'Enviando';
    estadoEnvio.textContent = '';

    const datos = {
        access_key: ACCESS_KEY,
        subject: 'Nuevo mensaje desde tu Portafolio Web',
        email: document.getElementById('correoContacto').value,
        message: document.getElementById('mensajeContacto').value
    };

    try {
        const respuesta = await fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify(datos)
        });

        const resultado = await respuesta.json();

        if (resultado.success) {
            estadoEnvio.style.color = '#3B2338';
            estadoEnvio.textContent = '¡Mensaje enviado con éxito! Gracias por escribir ❀';
            formContacto.reset();
        } else {
            estadoEnvio.style.color = '#9d2b53';
            estadoEnvio.textContent = resultado.message || 'No se pudo enviar el mensaje.';
        }
    } catch (error) {
        estadoEnvio.style.color = '#9d2b53';
        estadoEnvio.textContent = 'Error de red al enviar. Inténtalo de nuevo.';
    } finally {
        btnEnviar.disabled = false;
        btnEnviar.textContent = 'Enviar mensaje ♡';
    }
});