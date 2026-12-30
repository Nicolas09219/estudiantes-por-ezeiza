const ANIO = 2027;
const MESES = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
const DIAS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];

const TIPOS = {
	'insc-ingr': { nombre: 'Inscripción ingresantes: Alfabetización Académica e ICP', color: '#00897b', estilo: 'relleno' },
	'cursada-ingr': { nombre: 'Cursada ingresantes: Alfabetización Académica e ICP', color: '#00897b', estilo: 'contorno' },
	'insc-mesas': { nombre: 'Inscripción a mesas de exámenes finales', color: '#d32f2f', estilo: 'contorno' },
	'examenes': { nombre: 'Exámenes finales: mesas, días y horarios', color: '#fbc02d', estilo: 'contorno' },
	'insc-1c': { nombre: 'Inscripción primer cuatrimestre', color: '#ff8200', estilo: 'relleno' },
	'cursada-1c': { nombre: 'Primer cuatrimestre: inicio y cierre de cursada', color: '#ff8200', estilo: 'contorno' },
	'receso': { nombre: 'Receso invernal', color: '#4dd0e1', estilo: 'relleno' },
	'insc-2c': { nombre: 'Inscripción a materias: segundo cuatrimestre', color: '#2e7d32', estilo: 'relleno' },
	'cursada-2c': { nombre: 'Segundo cuatrimestre: inicio y cierre de cursada', color: '#2e7d32', estilo: 'contorno' },
	'art7': { nombre: 'Inscripción Art. 7 LES', color: '#6d4c41', estilo: 'relleno' },
	'carreras-2028': { nombre: 'Inscripción a carreras 2028', color: '#7b1fa2', estilo: 'relleno' },
	'feriado': { nombre: 'Feriado nacional y días no laborables', color: '#1565c0', estilo: 'feriado' }
};

// [desde, hasta, tipo, descripción]. Fechas inclusivas.
const EVENTOS = [
	['2027-02-01', '2027-02-04', 'insc-ingr', 'Inscripción a Alfabetización Académica e ICP'],
	['2027-02-10', '2027-03-09', 'cursada-ingr', 'Cursada de Alfabetización Académica e ICP (inicio 10/02, cierre 09/03)'],
	['2027-02-17', '2027-02-18', 'insc-mesas', 'Inscripción a mesas de exámenes finales'],
	['2027-02-22', '2027-02-27', 'examenes', 'Exámenes finales'],
	['2027-03-10', '2027-03-11', 'insc-1c', 'Inscripción al primer cuatrimestre'],
	['2027-03-15', '2027-07-03', 'cursada-1c', 'Primer cuatrimestre (inicio 15/03, cierre 03/07)'],
	['2027-04-14', '2027-04-15', 'insc-mesas', 'Inscripción a mesas de exámenes finales'],
	['2027-07-07', '2027-07-08', 'insc-mesas', 'Inscripción a mesas de exámenes finales'],
	['2027-07-12', '2027-07-17', 'examenes', 'Exámenes finales'],
	['2027-07-19', '2027-07-30', 'receso', 'Receso invernal'],
	['2027-07-28', '2027-07-29', 'insc-mesas', 'Inscripción a mesas de exámenes finales'],
	['2027-08-02', '2027-08-07', 'examenes', 'Exámenes finales'],
	['2027-08-11', '2027-08-12', 'insc-2c', 'Inscripción a materias del segundo cuatrimestre'],
	['2027-08-17', '2027-12-04', 'cursada-2c', 'Segundo cuatrimestre (inicio 17/08, cierre 04/12)'],
	['2027-08-18', '2027-09-20', 'art7', 'Inscripción Art. 7 LES'],
	['2027-09-27', '2027-11-26', 'carreras-2028', 'Inscripción a carreras 2028'],
	['2027-10-20', '2027-10-21', 'examenes', 'Exámenes finales'],
	['2027-10-25', '2027-10-30', 'examenes', 'Exámenes finales'],
	['2027-12-07', '2027-12-18', 'examenes', 'Exámenes finales'],
	['2027-12-08', '2027-12-09', 'insc-mesas', 'Inscripción a mesas de exámenes finales']
];

const FERIADOS = [
	['2027-01-01', 'Año Nuevo'],
	['2027-02-08', 'Carnaval'],
	['2027-02-09', 'Carnaval'],
	['2027-03-24', 'Día Nacional de la Memoria por la Verdad y la Justicia'],
	['2027-03-25', 'Jueves Santo'],
	['2027-03-26', 'Viernes Santo'],
	['2027-04-02', 'Día del Veterano y de los Caídos en la Guerra de Malvinas'],
	['2027-05-01', 'Día del Trabajador'],
	['2027-05-25', 'Día de la Revolución de Mayo'],
	['2027-06-17', 'Paso a la Inmortalidad del General Martín Miguel de Güemes (trasladable)'],
	['2027-06-20', 'Paso a la Inmortalidad del General Manuel Belgrano'],
	['2027-06-27', 'Día del Trabajador del Estado (día no laborable)'],
	['2027-07-09', 'Día de la Independencia'],
	['2027-08-17', 'Paso a la Inmortalidad del General José de San Martín (trasladable)'],
	['2027-10-12', 'Día del Respeto a la Diversidad Cultural (trasladable)'],
	['2027-10-20', 'Día del Municipio de Ezeiza'],
	['2027-11-20', 'Día de la Soberanía Nacional'],
	['2027-12-08', 'Inmaculada Concepción de María'],
	['2027-12-25', 'Navidad']
];

function parsear(fecha) {
	const [anio, mes, dia] = fecha.split('-').map(Number);
	return new Date(Date.UTC(anio, mes - 1, dia));
}

function aIso(fecha) {
	return fecha.toISOString().slice(0, 10);
}

function diaSemana(fecha) {
	return (fecha.getUTCDay() + 6) % 7;
}

const porFecha = new Map();
for (const [desde, hasta, tipo, texto] of EVENTOS) {
	const fin = parsear(hasta);
	for (let fecha = parsear(desde); fecha <= fin; fecha.setUTCDate(fecha.getUTCDate() + 1)) {
		const clave = aIso(fecha);
		if (!porFecha.has(clave)) porFecha.set(clave, []);
		porFecha.get(clave).push({ tipo, texto });
	}
}
for (const [fecha, nombre] of FERIADOS) {
	if (!porFecha.has(fecha)) porFecha.set(fecha, []);
	porFecha.get(fecha).push({ tipo: 'feriado', texto: nombre });
}

const feriadoPorFecha = new Map(FERIADOS);
const hoy = new Date();
const hoyIso = hoy.getFullYear() === ANIO ? aIso(new Date(Date.UTC(hoy.getFullYear(), hoy.getMonth(), hoy.getDate()))) : '';

const elementos = {
	meses: document.querySelector('.cal-meses'),
	tarjeta: document.querySelector('.cal-tarjeta'),
	titulo: document.getElementById('cal-mes-titulo'),
	grid: document.getElementById('cal-grid'),
	detalle: document.getElementById('cal-detalle'),
	leyenda: document.getElementById('cal-leyenda'),
	feriados: document.getElementById('cal-feriados-lista')
};

const estado = {
	mes: hoy.getFullYear() === ANIO ? hoy.getMonth() : 0,
	filtros: new Set()
};

function crearSwatch(tipo) {
	const swatch = document.createElement('i');
	swatch.className = 'swatch';
	swatch.setAttribute('aria-hidden', 'true');
	const { color, estilo } = TIPOS[tipo];
	if (estilo === 'relleno') swatch.style.background = color;
	else if (estilo === 'contorno') {
		swatch.style.background = '#fff';
		swatch.style.boxShadow = `inset 0 0 0 3px ${color}`;
	} else {
		swatch.style.background = color;
		swatch.style.boxShadow = '0 0 0 3px #fff, 0 0 0 5px ' + color;
	}
	return swatch;
}

function renderLeyenda() {
	const fragmento = document.createDocumentFragment();
	for (const tipo of Object.keys(TIPOS)) {
		const boton = document.createElement('button');
		boton.type = 'button';
		boton.className = 'cal-ref';
		boton.dataset.tipo = tipo;
		boton.setAttribute('aria-pressed', 'false');
		boton.append(crearSwatch(tipo), TIPOS[tipo].nombre);
		boton.addEventListener('click', () => {
			if (estado.filtros.has(tipo)) estado.filtros.delete(tipo);
			else estado.filtros.add(tipo);
			boton.setAttribute('aria-pressed', String(estado.filtros.has(tipo)));
			aplicarFiltros();
		});
		fragmento.append(boton);
	}
	elementos.leyenda.replaceChildren(fragmento);
}

function renderFeriados() {
	const fragmento = document.createDocumentFragment();
	for (const [fecha, nombre] of FERIADOS) {
		const d = parsear(fecha);
		const item = document.createElement('li');
		const fechaTexto = document.createElement('b');
		fechaTexto.textContent = `${DIAS[diaSemana(d)].slice(0, 3)} ${d.getUTCDate()} de ${MESES[d.getUTCMonth()].toLowerCase()}`;
		item.append(fechaTexto, nombre);
		fragmento.append(item);
	}
	elementos.feriados.replaceChildren(fragmento);
}

function renderTabsMeses() {
	const fragmento = document.createDocumentFragment();
	MESES.forEach((nombre, indice) => {
		const boton = document.createElement('button');
		boton.type = 'button';
		boton.className = 'cal-mes-tab';
		boton.textContent = nombre;
		boton.dataset.mes = indice;
		boton.setAttribute('role', 'tab');
		boton.addEventListener('click', () => renderMes(indice));
		fragmento.append(boton);
	});
	elementos.meses.replaceChildren(fragmento);
}

function aplicarFiltros() {
	const hayFiltros = estado.filtros.size > 0;
	elementos.grid.classList.toggle('filtrando', hayFiltros);
	elementos.grid.querySelectorAll('.cal-dia').forEach(dia => {
		const tipos = dia.dataset.tipos.split(' ').filter(Boolean);
		const visible = !hayFiltros || tipos.some(tipo => estado.filtros.has(tipo));
		dia.classList.toggle('atenuado', !visible);
	});
}

function reiniciarAnimacion(elemento, clase) {
	elemento.classList.remove(clase);
	void elemento.offsetWidth;
	elemento.classList.add(clase);
}

function mostrarDetalle(fecha, boton) {
	elementos.grid.querySelectorAll('.cal-dia.seleccionado').forEach(dia => dia.classList.remove('seleccionado'));
	boton.classList.add('seleccionado');

	const d = parsear(fecha);
	const titulo = document.createElement('h4');
	titulo.textContent = `${DIAS[diaSemana(d)]} ${d.getUTCDate()} de ${MESES[d.getUTCMonth()].toLowerCase()} de ${ANIO}`;
	const items = porFecha.get(fecha) || [];
	const contenido = [titulo];

	if (items.length === 0) {
		const vacio = document.createElement('p');
		vacio.className = 'vacio';
		vacio.textContent = 'Sin actividades registradas para este día.';
		contenido.push(vacio);
	} else {
		const lista = document.createElement('ul');
		for (const { tipo, texto } of items) {
			const li = document.createElement('li');
			li.append(crearSwatch(tipo), texto);
			lista.append(li);
		}
		contenido.push(lista);
	}

	elementos.detalle.replaceChildren(...contenido);
	reiniciarAnimacion(elementos.detalle, 'animado');
}

function renderMes(mes) {
	estado.mes = mes;
	elementos.titulo.textContent = `${MESES[mes]} ${ANIO}`;
	elementos.meses.querySelectorAll('.cal-mes-tab').forEach(boton => {
		const activo = Number(boton.dataset.mes) === mes;
		boton.classList.toggle('activo', activo);
		boton.setAttribute('aria-selected', String(activo));
	});

	const offset = diaSemana(new Date(Date.UTC(ANIO, mes, 1)));
	const cantidadDias = new Date(Date.UTC(ANIO, mes + 1, 0)).getUTCDate();
	const fragmento = document.createDocumentFragment();

	for (let i = 0; i < offset; i++) {
		const vacio = document.createElement('span');
		vacio.setAttribute('aria-hidden', 'true');
		fragmento.append(vacio);
	}

	for (let dia = 1; dia <= cantidadDias; dia++) {
		const fecha = aIso(new Date(Date.UTC(ANIO, mes, dia)));
		const items = porFecha.get(fecha) || [];
		const tipos = [...new Set(items.map(item => item.tipo))];
		const boton = document.createElement('button');
		boton.type = 'button';
		boton.className = 'cal-dia';
		boton.dataset.fecha = fecha;
		boton.dataset.tipos = tipos.join(' ');
		boton.style.setProperty('--i', offset + dia - 1);
		boton.title = items.map(item => item.texto).join('\n') || 'Sin actividades';
		boton.setAttribute('aria-label', `${dia} de ${MESES[mes].toLowerCase()}: ${items.length ? items.map(item => item.texto).join('; ') : 'sin actividades'}`);

		if (diaSemana(new Date(Date.UTC(ANIO, mes, dia))) >= 5) boton.classList.add('finde');
		if (fecha === hoyIso) boton.classList.add('hoy');
		if (feriadoPorFecha.has(fecha)) boton.classList.add('feriado');
		for (const tipo of tipos) boton.classList.add(`tipo-${tipo}`);

		const numero = document.createElement('span');
		numero.className = 'cal-numero';
		numero.textContent = dia;
		const puntos = document.createElement('span');
		puntos.className = 'cal-puntos';
		puntos.setAttribute('aria-hidden', 'true');
		for (const tipo of tipos) {
			const punto = document.createElement('i');
			punto.style.background = TIPOS[tipo].color;
			puntos.append(punto);
		}
		boton.append(numero, puntos);
		boton.addEventListener('click', () => mostrarDetalle(fecha, boton));
		fragmento.append(boton);
	}

	elementos.grid.replaceChildren(fragmento);
	reiniciarAnimacion(elementos.grid, 'animar');
	aplicarFiltros();
	elementos.detalle.replaceChildren(Object.assign(document.createElement('p'), {
		className: 'vacio',
		textContent: 'Seleccioná un día para ver sus actividades.'
	}));
}

document.querySelectorAll('.cal-nav').forEach(boton => {
	boton.addEventListener('click', () => {
		const paso = Number(boton.dataset.paso);
		renderMes((estado.mes + paso + 12) % 12);
	});
});

elementos.tarjeta.addEventListener('keydown', event => {
	if (event.key === 'ArrowLeft') renderMes((estado.mes + 11) % 12);
	if (event.key === 'ArrowRight') renderMes((estado.mes + 1) % 12);
});

renderTabsMeses();
renderLeyenda();
renderFeriados();
renderMes(estado.mes);
