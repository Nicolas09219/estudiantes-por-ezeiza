// Pegá acá la URL de la aplicación web de Google Apps Script (termina en /exec).
const URL_HOJA = 'https://script.google.com/macros/s/AKfycbyinn2cDDIRrjQeTndCU-U6klyv8Qr95nm1qEEblsp0NtS4JRFuS3LmQIu0RRBQyQzo4g/exec';

const form = document.getElementById('form-inscripcion');
const aviso = form.querySelector('.curso-aviso');
const boton = form.querySelector('button');

function mostrarAviso(texto, error) {
	aviso.textContent = texto;
	aviso.classList.toggle('error', error);
	aviso.hidden = false;
}

form.addEventListener('submit', async evento => {
	evento.preventDefault();
	aviso.hidden = true;
	const campos = Array.from(form.querySelectorAll('input'));
	campos.forEach(campo => campo.classList.remove('falta'));
	const vacios = campos.filter(campo => !campo.value.trim());
	if (vacios.length) {
		// Fuerza reiniciar la animación aunque el campo ya estuviera marcado
		void form.offsetWidth;
		vacios.forEach(campo => campo.classList.add('falta'));
		vacios[0].focus();
		mostrarAviso('Completá los campos marcados en rojo.', true);
		return;
	}
	if (!URL_HOJA) {
		mostrarAviso('El formulario todavía no está conectado a la hoja de cálculo.', true);
		return;
	}
	const datos = new URLSearchParams();
	campos.forEach(campo => datos.append(campo.name, campo.value.trim()));
	datos.append('Curso', form.dataset.curso);
	boton.disabled = true;
	try {
		// no-cors: Apps Script no devuelve cabeceras CORS, la respuesta no se puede leer
		await fetch(URL_HOJA, { method: 'POST', mode: 'no-cors', body: datos });
		form.reset();
		mostrarAviso('¡Inscripción registrada! Gracias.', false);
	} catch {
		mostrarAviso('No se pudo enviar. Probá de nuevo en unos minutos.', true);
	} finally {
		boton.disabled = false;
	}
});

form.addEventListener('input', evento => evento.target.classList.remove('falta'));
