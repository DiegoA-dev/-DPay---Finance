// ==========================================
// ᗡPay — Gestor Personal de Finanzas
// ==========================================

import {
  auth,
  db,
  googleProvider,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  collection,
  doc,
  setDoc,
  deleteDoc,
  onSnapshot,
  query,
  orderBy
} from "./firebase.js";

// Usuario actual de Firebase
let usuarioActual = null;
let desuscribirMovimientos = null;
let desuscribirCategorias = null;
let desuscribirDetectados = null;
let movimientosDetectados = [];
let notificacionPendienteURL = null;

// --- ICONOS SVG PROFESIONALES (0 EMOJIS) ---
const ICONOS_SVG = {
  comida: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8h1a4 4 0 0 1 0 8h-1"></path><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"></path><line x1="6" y1="1" x2="6" y2="4"></line><line x1="10" y1="1" x2="10" y2="4"></line><line x1="14" y1="1" x2="14" y2="4"></line></svg>`,
  transporte: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.5 2.8C2.1 10.7 2 11.3 2 12v4c0 .6.4 1 1 1h2"></path><circle cx="7" cy="17" r="2"></circle><path d="M9 17h6"></path><circle cx="17" cy="17" r="2"></circle></svg>`,
  entretenimiento: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"></rect><line x1="7" y1="2" x2="7" y2="22"></line><line x1="17" y1="2" x2="17" y2="22"></line><line x1="2" y1="12" x2="22" y2="12"></line><line x1="2" y1="7" x2="7" y2="7"></line><line x1="2" y1="17" x2="7" y2="17"></line><line x1="17" y1="17" x2="22" y2="17"></line><line x1="17" y1="7" x2="22" y2="7"></line></svg>`,
  salud: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path><path d="M12 5v6"></path><path d="M9 8h6"></path></svg>`,
  compras: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path><path d="M3 6h18"></path><path d="M16 10a4 4 0 0 1-8 0"></path></svg>`,
  ropa: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"></path></svg>`,
  hogar: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>`,
  educacion: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"></path><path d="M6 12v5c3 3 9 3 12 0v-5"></path></svg>`,
  salario: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"></rect><line x1="2" y1="10" x2="22" y2="10"></line><circle cx="12" cy="15" r="2"></circle></svg>`,
  ventas: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline><polyline points="17 6 23 6 23 12"></polyline></svg>`,
  inversiones: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"></path><path d="M12 18V6"></path></svg>`,
  otros: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="1"></circle><circle cx="19" cy="12" r="1"></circle><circle cx="5" cy="12" r="1"></circle></svg>`,
  nueva: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>`,
  generica: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path><line x1="7" y1="7" x2="7.01" y2="7"></line></svg>`,
  edit: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"></path></svg>`,
  delete: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>`,
};

function normalizarClave(texto) {
  if (!texto) return "generica";
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

function obtenerIconoCategoria(nombre) {
  const clave = normalizarClave(nombre);
  return ICONOS_SVG[clave] || ICONOS_SVG.generica;
}

// Prevención estricta de XSS (Seguridad)
function escapeHTML(str) {
  if (str === null || str === undefined) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

const categorias = [
  { nombre: "Comida", tipo: "gasto", personalizada: false },
  { nombre: "Transporte", tipo: "gasto", personalizada: false },
  { nombre: "Entretenimiento", tipo: "gasto", personalizada: false },
  { nombre: "Salud", tipo: "gasto", personalizada: false },
  { nombre: "Compras", tipo: "gasto", personalizada: false },
  { nombre: "Hogar", tipo: "gasto", personalizada: false },
  { nombre: "Educación", tipo: "gasto", personalizada: false },
  { nombre: "Salario", tipo: "ingreso", personalizada: false },
  { nombre: "Ventas", tipo: "ingreso", personalizada: false },
  { nombre: "Inversiones", tipo: "ingreso", personalizada: false },
  { nombre: "Otros", tipo: "ambos", personalizada: false },
];

const categoriasTemporales = {
  gasto: [],
  ingreso: [],
};

function fechaRelativa(diasAtras = 0) {
  const d = new Date();
  d.setDate(d.getDate() - diasAtras);
  return d.toISOString().split("T")[0];
}

const MOVIMIENTOS_DEFAULT = [
  
];

let movimientos = [...MOVIMIENTOS_DEFAULT];
let saldoOculto = false;
let pantallaAnterior = "dashboard";
let movimientoEditandoId = null;

// --- HELPERS DE FORMATEO ---
function formatearMoneda(monto) {
  if (saldoOculto) return "Q ••••••";
  return `Q ${Number(monto).toLocaleString("es-GT", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function formatearFecha(fechaStr) {
  if (!fechaStr) return "";
  const [anio, mes, dia] = fechaStr.split("-");
  const fechaObjeto = new Date(Number(anio), Number(mes) - 1, Number(dia));
  return fechaObjeto.toLocaleDateString("es-GT", {
    day: "numeric",
    month: "short",
  });
}

function obtenerEtiquetaFecha(fechaStr) {
  const [anio, mes, dia] = fechaStr.split("-");
  const fechaMovimiento = new Date(Number(anio), Number(mes) - 1, Number(dia));
  fechaMovimiento.setHours(0, 0, 0, 0);

  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);

  const ayer = new Date(hoy);
  ayer.setDate(ayer.getDate() - 1);

  if (fechaMovimiento.getTime() === hoy.getTime()) return "Hoy";
  if (fechaMovimiento.getTime() === ayer.getTime()) return "Ayer";

  return fechaMovimiento.toLocaleDateString("es-GT", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
}

const NOMBRES_METODOS = {
  efectivo: "Efectivo",
  debito: "Débito",
  credito: "Crédito",
  transferencia: "Transferencia",
};

// --- NAVEGACIÓN ---
const pantallas = document.querySelectorAll("main section.view-panel");
const desktopNavLinks = document.querySelectorAll(".desktop-nav-links .nav-ghost-link");
const mobileTabs = document.querySelectorAll(".mobile-pill-dock .mobile-tab-btn");
const botonesNavegacion = document.querySelectorAll("[data-pantalla]");

function cambiarPantalla(pantallaId) {
  pantallas.forEach((pantalla) => {
    pantalla.hidden = pantalla.id !== pantallaId;
  });

  desktopNavLinks.forEach((link) => {
    const coincide = link.dataset.pantalla === pantallaId;
    link.classList.toggle("activo", coincide);
  });

  mobileTabs.forEach((tab) => {
    const coincide = tab.dataset.pantalla === pantallaId;
    tab.classList.toggle("activo", coincide);
  });

  window.scrollTo({ top: 0, behavior: "smooth" });

  if (pantallaId === "historial") mostrarHistorial();
  else if (pantallaId === "estadisticas") actualizarEstadisticas();
  else if (pantallaId === "dashboard") actualizarDashboard();
  else if (pantallaId === "categorias") mostrarCategoriasPersonalizadas();
}

botonesNavegacion.forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = btn.dataset.pantalla;
    if (target) cambiarPantalla(target);
  });
});

// --- PRIVACIDAD ---
const btnOcultarSaldo = document.getElementById("btn-ocultar-saldo");
const iconEyeOpen = btnOcultarSaldo.querySelector(".icon-eye-open");
const iconEyeClosed = btnOcultarSaldo.querySelector(".icon-eye-closed");
const btnOcultarTexto = btnOcultarSaldo.querySelector(".btn-text");

btnOcultarSaldo.addEventListener("click", () => {
  saldoOculto = !saldoOculto;
  if (saldoOculto) {
    if (iconEyeOpen) iconEyeOpen.style.display = "none";
    if (iconEyeClosed) iconEyeClosed.style.display = "block";
    if (btnOcultarTexto) btnOcultarTexto.textContent = "Mostrar";
  } else {
    if (iconEyeOpen) iconEyeOpen.style.display = "block";
    if (iconEyeClosed) iconEyeClosed.style.display = "none";
    if (btnOcultarTexto) btnOcultarTexto.textContent = "Ocultar";
  }
  actualizarDashboard();
  actualizarEstadisticas();
  mostrarHistorial();
});

// --- FORMULARIO NUEVO MOVIMIENTO ---
const botonAgregarMobile = document.getElementById("btn-agregar-movimiento");
const botonAgregarDesktop = document.getElementById("btn-desktop-agregar");
const formularioMovimiento = document.getElementById("formulario-movimiento");
const botonCancelar = document.getElementById("btn-cancelar-movimiento");
const formulario = document.getElementById("form-movimiento");
const inputFecha = document.getElementById("fecha-movimiento");
const selectorCategoria = document.getElementById("categoria");
const selectoresTipo = document.querySelectorAll('input[name="tipo"]');
const contenedorCategoriasMovimiento = document.getElementById("lista-categorias-movimiento");

inputFecha.value = new Date().toISOString().split("T")[0];

function abrirFormularioRegistro() {
  const seccionActiva = document.querySelector("main section.view-panel:not([hidden])");
  pantallaAnterior = seccionActiva ? seccionActiva.id : "dashboard";

  movimientoEditandoId = null;
  formulario.reset();
  inputFecha.value = new Date().toISOString().split("T")[0];

  formulario.elements["tipo"].value = "gasto";
  actualizarCategorias("gasto");

  const btnSubmit = formulario.querySelector('button[type="submit"] span');
  if (btnSubmit) btnSubmit.textContent = "Guardar movimiento";

  pantallas.forEach((p) => (p.hidden = true));
  formularioMovimiento.hidden = false;

  desktopNavLinks.forEach((l) => l.classList.remove("activo"));
  mobileTabs.forEach((t) => t.classList.remove("activo"));

  window.scrollTo({ top: 0, behavior: "smooth" });
  document.getElementById("monto").focus();
}

if (botonAgregarMobile) botonAgregarMobile.addEventListener("click", abrirFormularioRegistro);
if (botonAgregarDesktop) botonAgregarDesktop.addEventListener("click", abrirFormularioRegistro);

botonCancelar.addEventListener("click", () => {
  movimientoEditandoId = null;
  formulario.reset();
  formularioMovimiento.hidden = true;
  cambiarPantalla(pantallaAnterior);
});

// Creación de tarjeta visual de categoría (ICONO SVG + NOMBRE)
function crearTarjetaCategoria(nombre) {
  const chip = document.createElement("button");
  chip.type = "button";
  chip.classList.add("cat-card-tile");
  chip.dataset.categoria = nombre;

  const iconSvg = obtenerIconoCategoria(nombre);
  chip.innerHTML = `
    <div class="cat-card-icon">${iconSvg}</div>
    <span class="cat-card-name">${escapeHTML(nombre)}</span>
  `;

  if (selectorCategoria.value === nombre) {
    chip.classList.add("seleccionada");
  }

  return chip;
}

function actualizarCategorias(tipoSeleccionado, categoriaActual = "") {
  contenedorCategoriasMovimiento.innerHTML = "";

  const categoriasDisponibles = categorias.filter(
    (c) => c.tipo === tipoSeleccionado || c.tipo === "ambos"
  );

  const nombresCategorias = [
    ...categoriasDisponibles.map((c) => c.nombre),
    ...(categoriasTemporales[tipoSeleccionado] || []),
  ];

  if (categoriaActual && !nombresCategorias.includes(categoriaActual)) {
    nombresCategorias.push(categoriaActual);
  }

  const categoriaElegida = categoriaActual || nombresCategorias[0] || "";
  selectorCategoria.value = categoriaElegida;

  // Renderizar tarjetas de categorías existentes
  nombresCategorias.forEach((nombre) => {
    const chip = crearTarjetaCategoria(nombre);
    contenedorCategoriasMovimiento.appendChild(chip);
  });

  // Agregar tarjeta "+ Nueva" interactiva en el grid
  const tileNueva = document.createElement("button");
  tileNueva.type = "button";
  tileNueva.classList.add("cat-card-tile", "cat-card-new-tile");
  tileNueva.innerHTML = `
    <div class="cat-card-icon">${ICONOS_SVG.nueva}</div>
    <span class="cat-card-name">+ Nueva</span>
  `;
  tileNueva.addEventListener("click", (e) => {
    e.stopPropagation();
    btnAbrirModalCat.click();
  });
  contenedorCategoriasMovimiento.appendChild(tileNueva);

  contenedorCategoriasMovimiento.querySelectorAll(".cat-card-tile:not(.cat-card-new-tile)").forEach((btn) => {
    btn.classList.toggle("seleccionada", btn.dataset.categoria === categoriaElegida);
  });
}

contenedorCategoriasMovimiento.addEventListener("click", (e) => {
  const chip = e.target.closest("button[data-categoria]");
  if (!chip) return;

  selectorCategoria.value = chip.dataset.categoria;
  contenedorCategoriasMovimiento.querySelectorAll(".cat-card-tile").forEach((b) => {
    b.classList.remove("seleccionada");
  });
  chip.classList.add("seleccionada");
});

// MODAL RÁPIDO CATEGORÍA
const modalCategoria = document.getElementById("modal-categoria");
const btnAbrirModalCat = document.getElementById("btn-nueva-categoria");
const btnCerrarModalCat = document.getElementById("btn-cerrar-modal-categoria");
const btnCerrarModalX = document.getElementById("btn-cerrar-modal-x");
const btnGuardarModalCat = document.getElementById("btn-guardar-categoria-temporal");
const inputCategoriaTemporal = document.getElementById("nombre-categoria-temporal");
const errorCategoriaTemporal = document.getElementById("error-categoria-temporal");

function cerrarModalNuevaCategoria() {
  modalCategoria.hidden = true;
  errorCategoriaTemporal.textContent = "";
}

btnAbrirModalCat.addEventListener("click", () => {
  modalCategoria.hidden = false;
  inputCategoriaTemporal.value = "";
  errorCategoriaTemporal.textContent = "";
  inputCategoriaTemporal.focus();
});

btnCerrarModalCat.addEventListener("click", cerrarModalNuevaCategoria);
if (btnCerrarModalX) btnCerrarModalX.addEventListener("click", cerrarModalNuevaCategoria);

modalCategoria.addEventListener("click", (e) => {
  if (e.target === modalCategoria) cerrarModalNuevaCategoria();
});

window.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modalCategoria.hidden) cerrarModalNuevaCategoria();
});

btnGuardarModalCat.addEventListener("click", () => {
  const nombre = inputCategoriaTemporal.value.trim();
  const tipo = formulario.elements["tipo"].value;

  if (!nombre) {
    errorCategoriaTemporal.textContent = "Ingresa un nombre para la categoría.";
    return;
  }

  const yaExiste = [
    ...categorias,
    ...categoriasTemporales[tipo].map((n) => ({ nombre: n })),
  ].some((c) => c.nombre.toLowerCase() === nombre.toLowerCase());

  if (yaExiste) {
    errorCategoriaTemporal.textContent = "Ya existe esa categoría.";
    return;
  }

  categoriasTemporales[tipo].push(nombre);
  actualizarCategorias(tipo, nombre);
  cerrarModalNuevaCategoria();
});

selectoresTipo.forEach((s) => {
  s.addEventListener("change", () => actualizarCategorias(s.value));
});

formulario.addEventListener("submit", (e) => {
  e.preventDefault();

  const tipo = formulario.elements["tipo"].value;
  const cantidad = parseFloat(formulario.elements["monto"].value);
  const categoria = formulario.elements["categoria"].value;
  const descripcion = formulario.elements["descripcion"].value.trim();
  const fecha = formulario.elements["fecha"].value;
  const metodoPago = formulario.elements["metodoPago"].value;

  if (isNaN(cantidad) || cantidad <= 0) {
    alert("Ingresa un monto válido mayor a 0.");
    return;
  }
  if (!categoria) {
    alert("Elige una categoría para el movimiento.");
    return;
  }
  if (!fecha) {
    alert("Elige una fecha válida.");
    return;
  }

  if (movimientoEditandoId !== null) {
    const editId = movimientoEditandoId;
    const datosActualizados = {
      tipo,
      cantidad: Number(cantidad),
      categoria,
      descripcion,
      fecha,
      metodoPago,
    };

    const idx = movimientos.findIndex((m) => m.id === editId);
    if (idx !== -1) {
      movimientos[idx] = {
        ...movimientos[idx],
        ...datosActualizados,
      };
    }

    if (usuarioActual) {
      setDoc(doc(db, `users/${usuarioActual.uid}/movimientos`, editId), datosActualizados, { merge: true })
        .catch(err => console.error("Error al actualizar en Firestore:", err));
    }
  } else {
    const nuevoId = typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : `mov-${Date.now()}`;
    const nuevoMov = {
      id: nuevoId,
      tipo,
      cantidad: Number(cantidad),
      categoria,
      descripcion,
      fecha,
      metodoPago,
    };

    movimientos.unshift(nuevoMov);

    if (usuarioActual) {
      setDoc(doc(db, `users/${usuarioActual.uid}/movimientos`, nuevoId), nuevoMov)
        .catch(err => console.error("Error al guardar en Firestore:", err));
    }
  }

  movimientoEditandoId = null;
  actualizarDashboard();
  actualizarSelectoresCategorias();

  formulario.reset();
  actualizarCategorias("gasto");
  formularioMovimiento.hidden = true;
  cambiarPantalla(pantallaAnterior);
});

// --- CÁLCULOS FINANCIEROS ---
function calcularSaldo() {
  return movimientos.reduce((acc, m) => {
    return m.tipo === "ingreso" ? acc + m.cantidad : acc - m.cantidad;
  }, 0);
}

function calcularTotales(lista = movimientos) {
  let ingresos = 0;
  let gastos = 0;
  lista.forEach((m) => {
    if (m.tipo === "ingreso") ingresos += m.cantidad;
    else gastos += m.cantidad;
  });
  return { ingresos, gastos, neto: ingresos - gastos };
}

function obtenerMovimientosPorPeriodo(periodo, offset = 0) {
  const ref = new Date();

  if (periodo === "dia" || periodo === "hoy") {
    ref.setDate(ref.getDate() + offset);
    const fechaRef = ref.toISOString().split("T")[0];
    return movimientos.filter((m) => m.fecha === fechaRef);
  }

  if (periodo === "semana") {
    const inicio = new Date(ref);
    inicio.setHours(0, 0, 0, 0);
    const diaSemana = (inicio.getDay() + 6) % 7;
    inicio.setDate(inicio.getDate() - diaSemana + offset * 7);

    const fin = new Date(inicio);
    fin.setDate(fin.getDate() + 6);
    fin.setHours(23, 59, 59, 999);

    return movimientos.filter((m) => {
      const fm = new Date(`${m.fecha}T00:00:00`);
      return fm >= inicio && fm <= fin;
    });
  }

  if (periodo === "mes") {
    const anio = ref.getFullYear();
    const mes = ref.getMonth() + offset;
    const fInicio = new Date(anio, mes, 1);
    const aMes = fInicio.getFullYear();
    const mIdx = fInicio.getMonth();

    return movimientos.filter((m) => {
      const fm = new Date(`${m.fecha}T00:00:00`);
      return fm.getFullYear() === aMes && fm.getMonth() === mIdx;
    });
  }

  if (periodo === "anio" || periodo === "año") {
    const aRef = ref.getFullYear() + offset;
    return movimientos.filter((m) => {
      const fm = new Date(`${m.fecha}T00:00:00`);
      return fm.getFullYear() === aRef;
    });
  }

  return movimientos;
}

function calcularGastosPorCategoria(listaMovimientos) {
  const mapa = new Map();
  listaMovimientos.forEach((m) => {
    if (m.tipo !== "gasto") return;
    mapa.set(m.categoria, (mapa.get(m.categoria) || 0) + m.cantidad);
  });
  return mapa;
}

// --- DASHBOARD ---
const selectorPeriodo = document.getElementById("periodo-dashboard");

function mostrarSaldo() {
  const el = document.getElementById("saldo-total");
  el.textContent = formatearMoneda(calcularSaldo());
}

function mostrarTotales() {
  const periodo = selectorPeriodo.value;
  const actuales = obtenerMovimientosPorPeriodo(periodo, 0);
  const anteriores = obtenerMovimientosPorPeriodo(periodo, -1);

  const tActual = calcularTotales(actuales);
  const tAnterior = calcularTotales(anteriores);

  document.getElementById("total-ingresos").textContent = formatearMoneda(tActual.ingresos);
  document.getElementById("total-gastos").textContent = formatearMoneda(tActual.gastos);

  const cambioSaldoTexto = document.getElementById("cambio-saldo-periodo");
  if (tAnterior.neto !== 0) {
    const diff = ((tActual.neto - tAnterior.neto) / Math.abs(tAnterior.neto)) * 100;
    const esPos = diff >= 0;
    cambioSaldoTexto.textContent = `${esPos ? "+" : ""}${diff.toFixed(1)}% vs. período ant.`;
  } else {
    cambioSaldoTexto.textContent = "Estado consolidado";
  }
}

function mostrarMovimientosRecientes() {
  const contenedor = document.getElementById("movimientos-recientes");
  const mensajeVacio = document.getElementById("mensaje-sin-movimientos");

  contenedor.innerHTML = "";
  const recientes = movimientos.slice(0, 5);

  mensajeVacio.hidden = recientes.length > 0;

  recientes.forEach((m) => {
    const fila = document.createElement("div");
    fila.classList.add("ledger-row-entry");

    const signo = m.tipo === "ingreso" ? "+" : "−";
    const claseMonto = m.tipo === "ingreso" ? "is-income" : "is-expense";
    const iconSvg = obtenerIconoCategoria(m.categoria);

    fila.innerHTML = `
      <div class="ledger-icon-badge ${m.tipo}">
        ${iconSvg}
      </div>
      <div class="ledger-main-meta">
        <h4 class="ledger-concept">${escapeHTML(m.descripcion || m.categoria)}</h4>
        <div class="ledger-tags-line">
          <span class="tag-clean">${escapeHTML(m.categoria)}</span>
          <span>·</span>
          <span>${escapeHTML(NOMBRES_METODOS[m.metodoPago] || m.metodoPago)}</span>
          <span>·</span>
          <span>${formatearFecha(m.fecha)}</span>
        </div>
      </div>
      <div class="ledger-amount-col">
        <span class="transaction-amount-text ${claseMonto}">
          ${saldoOculto ? "Q ••••••" : `${signo} Q ${m.cantidad.toFixed(2)}`}
        </span>
      </div>
    `;

    contenedor.appendChild(fila);
  });
}

function actualizarDashboard() {
  mostrarSaldo();
  mostrarTotales();
  mostrarMovimientosRecientes();
}

selectorPeriodo.addEventListener("change", actualizarDashboard);

// --- ESTADÍSTICAS ---
const selectorPeriodoEstadisticas = document.getElementById("periodo-estadisticas");

function actualizarEstadisticas() {
  const periodo = selectorPeriodoEstadisticas.value;
  const actuales = obtenerMovimientosPorPeriodo(periodo, 0);
  const anteriores = obtenerMovimientosPorPeriodo(periodo, -1);

  const tActual = calcularTotales(actuales);
  const tAnterior = calcularTotales(anteriores);

  document.getElementById("estadistica-gastos").textContent = formatearMoneda(tActual.gastos);
  document.getElementById("estadistica-ingresos").textContent = formatearMoneda(tActual.ingresos);

  const diffGastos = tAnterior.gastos > 0
    ? (((tActual.gastos - tAnterior.gastos) / tAnterior.gastos) * 100).toFixed(1)
    : "0.0";
  document.getElementById("cambio-gastos").textContent = `${diffGastos > 0 ? "+" : ""}${diffGastos}% vs anterior`;

  const diffIngresos = tAnterior.ingresos > 0
    ? (((tActual.ingresos - tAnterior.ingresos) / tAnterior.ingresos) * 100).toFixed(1)
    : "0.0";
  document.getElementById("cambio-ingresos").textContent = `${diffIngresos > 0 ? "+" : ""}${diffIngresos}% vs anterior`;

  // Categoría destacada con SVG
  const gastosPorCat = calcularGastosPorCategoria(actuales);
  const contenedorTop = document.getElementById("categoria-principal");

  let catMax = null;
  let montoMax = 0;

  gastosPorCat.forEach((m, c) => {
    if (m > montoMax) {
      montoMax = m;
      catMax = c;
    }
  });

  if (catMax && montoMax > 0 && tActual.gastos > 0) {
    const ratio = (montoMax / tActual.gastos) * 100;
    const iconTop = obtenerIconoCategoria(catMax);
    contenedorTop.innerHTML = `
      <div class="top-spending-card">
        <div class="top-spending-badge-row">
          <span class="top-spending-tag">Mayor gasto del período</span>
          <div class="top-spending-icon-pill">${iconTop}</div>
        </div>
        <h4 class="top-spending-name">${escapeHTML(catMax)}</h4>
        <p class="top-spending-amount">
          ${saldoOculto ? "Q ••••••" : `Q ${montoMax.toFixed(2)}`}
          <span class="top-spending-ratio">(${ratio.toFixed(1)}% del total)</span>
        </p>
      </div>
    `;
  } else {
    contenedorTop.innerHTML = `
      <div class="cream-empty-slate">
        <p class="empty-lead">Sin gastos en este período</p>
      </div>
    `;
  }

  // Desglose
  mostrarDesgloseCategorias(actuales);
}

function mostrarDesgloseCategorias(listaMovimientos) {
  const contenedor = document.getElementById("desglose-categorias");
  const gastosPorCategoria = calcularGastosPorCategoria(listaMovimientos);
  const totalGastos = calcularTotales(listaMovimientos).gastos;

  contenedor.innerHTML = "";

  if (gastosPorCategoria.size === 0 || totalGastos === 0) {
    contenedor.innerHTML = `
      <div class="cream-empty-slate">
        <p class="empty-lead">Sin desglose disponible</p>
      </div>
    `;
    return;
  }

  const ordenadas = Array.from(gastosPorCategoria.entries()).sort((a, b) => b[1] - a[1]);

  ordenadas.forEach(([cat, total]) => {
    const porcentaje = totalGastos > 0 ? (total / totalGastos) * 100 : 0;
    const iconSvg = obtenerIconoCategoria(cat);
    const row = document.createElement("div");
    row.classList.add("breakdown-row");

    row.innerHTML = `
      <div class="breakdown-header-line">
        <div class="breakdown-name-wrapper">
          <span class="breakdown-icon-wrap">${iconSvg}</span>
          <span class="breakdown-name-label">${escapeHTML(cat)}</span>
        </div>
        <div class="breakdown-numbers-meta">
          <span class="breakdown-amount-text">${saldoOculto ? "Q ••••••" : `Q ${total.toFixed(2)}`}</span>
          <span class="breakdown-ratio-text">${porcentaje.toFixed(1)}%</span>
        </div>
      </div>
      <div class="breakdown-hairline-track">
        <div class="breakdown-ink-fill" style="width: ${porcentaje.toFixed(1)}%;"></div>
      </div>
    `;

    contenedor.appendChild(row);
  });
}

selectorPeriodoEstadisticas.addEventListener("change", actualizarEstadisticas);

// --- HISTORIAL ---
const selectorFiltroTipo = document.getElementById("filtro-tipo");
const selectorFiltroCategoria = document.getElementById("filtro-categoria");
const filtroDesde = document.getElementById("filtro-desde");
const filtroHasta = document.getElementById("filtro-hasta");
const selectorOrden = document.getElementById("orden-movimientos");
const campoBusqueda = document.getElementById("buscar-movimiento");
const listaHistorial = document.getElementById("lista-historial");
const selectorMetodoPago = document.getElementById("filtro-metodo-pago");

const pantallaFiltros = document.getElementById("filtros-historial");
const botonAbrirFiltros = document.getElementById("btn-abrir-filtros");
const botonAplicarFiltros = document.getElementById("btn-aplicar-filtros");
const botonLimpiarFiltros = document.getElementById("btn-limpiar-filtros");
const botonVolverHistorial = document.getElementById("btn-volver-historial");
const botonesFiltroRapido = document.querySelectorAll("[data-filtro-rapido]");

const filtrosAplicados = {
  tipo: "todos",
  categoria: "todas",
  metodoPago: "todos",
  desde: "",
  hasta: "",
  orden: "fecha-desc",
};

botonAbrirFiltros.addEventListener("click", () => {
  selectorFiltroTipo.value = filtrosAplicados.tipo;
  selectorFiltroCategoria.value = filtrosAplicados.categoria;
  selectorMetodoPago.value = filtrosAplicados.metodoPago;
  filtroDesde.value = filtrosAplicados.desde;
  filtroHasta.value = filtrosAplicados.hasta;
  selectorOrden.value = filtrosAplicados.orden;

  pantallas.forEach((p) => (p.hidden = true));
  pantallaFiltros.hidden = false;
  window.scrollTo({ top: 0, behavior: "smooth" });
});

botonVolverHistorial.addEventListener("click", () => {
  pantallaFiltros.hidden = true;
  document.getElementById("historial").hidden = false;
});

botonAplicarFiltros.addEventListener("click", () => {
  filtrosAplicados.tipo = selectorFiltroTipo.value;
  filtrosAplicados.categoria = selectorFiltroCategoria.value;
  filtrosAplicados.metodoPago = selectorMetodoPago.value;
  filtrosAplicados.desde = filtroDesde.value;
  filtrosAplicados.hasta = filtroHasta.value;
  filtrosAplicados.orden = selectorOrden.value;

  botonesFiltroRapido.forEach((b) => {
    b.setAttribute("aria-pressed", b.dataset.filtroRapido === filtrosAplicados.tipo ? "true" : "false");
  });

  pantallaFiltros.hidden = true;
  document.getElementById("historial").hidden = false;
  mostrarHistorial();
});

botonLimpiarFiltros.addEventListener("click", () => {
  selectorFiltroTipo.value = "todos";
  selectorFiltroCategoria.value = "todas";
  selectorMetodoPago.value = "todos";
  filtroDesde.value = "";
  filtroHasta.value = "";
  selectorOrden.value = "fecha-desc";
});

botonesFiltroRapido.forEach((btn) => {
  btn.addEventListener("click", () => {
    filtrosAplicados.tipo = btn.dataset.filtroRapido;
    selectorFiltroTipo.value = filtrosAplicados.tipo;

    botonesFiltroRapido.forEach((b) => {
      b.setAttribute("aria-pressed", b.dataset.filtroRapido === filtrosAplicados.tipo ? "true" : "false");
    });

    mostrarHistorial();
  });
});

campoBusqueda.addEventListener("input", mostrarHistorial);

function mostrarHistorial() {
  const texto = campoBusqueda.value.trim().toLowerCase();

  const filtrados = movimientos.filter((m) => {
    const t = `${m.categoria} ${m.descripcion} ${m.metodoPago}`.toLowerCase();
    const cTexto = t.includes(texto);
    const cTipo = filtrosAplicados.tipo === "todos" || m.tipo === filtrosAplicados.tipo;
    const cCat = filtrosAplicados.categoria === "todas" || m.categoria === filtrosAplicados.categoria;
    const cMet = filtrosAplicados.metodoPago === "todos" || m.metodoPago === filtrosAplicados.metodoPago;
    const cDesde = !filtrosAplicados.desde || m.fecha >= filtrosAplicados.desde;
    const cHasta = !filtrosAplicados.hasta || m.fecha <= filtrosAplicados.hasta;
    return cTexto && cTipo && cCat && cMet && cDesde && cHasta;
  });

  filtrados.sort((a, b) => {
    if (filtrosAplicados.orden === "fecha-desc") return b.fecha.localeCompare(a.fecha);
    if (filtrosAplicados.orden === "fecha-asc") return a.fecha.localeCompare(b.fecha);
    if (filtrosAplicados.orden === "monto-desc") return b.cantidad - a.cantidad;
    return a.cantidad - b.cantidad;
  });

  listaHistorial.innerHTML = "";

  if (filtrados.length === 0) {
    listaHistorial.innerHTML = `
      <div class="cream-empty-slate">
        <p class="empty-lead">No hay movimientos que coincidan con la búsqueda</p>
      </div>
    `;
    return;
  }

  const grupos = new Map();
  filtrados.forEach((m) => {
    if (!grupos.has(m.fecha)) grupos.set(m.fecha, []);
    grupos.get(m.fecha).push(m);
  });

  grupos.forEach((movs, fecha) => {
    const diaHeader = document.createElement("div");
    diaHeader.classList.add("history-day-header");
    diaHeader.innerHTML = `<span class="history-date-label">${escapeHTML(obtenerEtiquetaFecha(fecha))}</span>`;
    listaHistorial.appendChild(diaHeader);

    const stack = document.createElement("div");
    stack.classList.add("editorial-ledger-stack");

    movs.forEach((m) => {
      const fila = document.createElement("div");
      fila.classList.add("ledger-row-entry");

      const signo = m.tipo === "ingreso" ? "+" : "−";
      const claseMonto = m.tipo === "ingreso" ? "is-income" : "is-expense";
      const iconSvg = obtenerIconoCategoria(m.categoria);

      fila.innerHTML = `
        <div class="ledger-icon-badge ${m.tipo}">
          ${iconSvg}
        </div>
        <div class="ledger-main-meta">
          <h4 class="ledger-concept">${escapeHTML(m.descripcion || m.categoria)}</h4>
          <div class="ledger-tags-line">
            <span class="tag-clean">${escapeHTML(m.categoria)}</span>
            <span>·</span>
            <span>${escapeHTML(NOMBRES_METODOS[m.metodoPago] || m.metodoPago)}</span>
          </div>
        </div>
        <div class="ledger-amount-col">
          <span class="transaction-amount-text ${claseMonto}">
            ${saldoOculto ? "Q ••••••" : `${signo} Q ${m.cantidad.toFixed(2)}`}
          </span>
          <div class="ledger-actions-row">
            <button type="button" class="btn-micro-text edit-btn" title="Editar">
              ${ICONOS_SVG.edit} <span>Editar</span>
            </button>
            <button type="button" class="btn-micro-text danger delete-btn" title="Eliminar">
              ${ICONOS_SVG.delete} <span>Borrar</span>
            </button>
          </div>
        </div>
      `;

      fila.querySelector(".edit-btn").addEventListener("click", () => editarMovimiento(m.id));
      fila.querySelector(".delete-btn").addEventListener("click", () => eliminarMovimiento(m.id));

      stack.appendChild(fila);
    });

    listaHistorial.appendChild(stack);
  });
}

function editarMovimiento(id) {
  const mov = movimientos.find((m) => m.id === id);
  if (!mov) return;

  movimientoEditandoId = mov.id;
  pantallaAnterior = "historial";

  formulario.elements["tipo"].value = mov.tipo;
  formulario.elements["monto"].value = mov.cantidad;
  actualizarCategorias(mov.tipo, mov.categoria);
  formulario.elements["descripcion"].value = mov.descripcion || "";
  formulario.elements["fecha"].value = mov.fecha;
  formulario.elements["metodoPago"].value = mov.metodoPago;

  const btnSubmit = formulario.querySelector('button[type="submit"] span');
  if (btnSubmit) btnSubmit.textContent = "Guardar cambios";

  pantallas.forEach((p) => (p.hidden = true));
  formularioMovimiento.hidden = false;
  desktopNavLinks.forEach((l) => l.classList.remove("activo"));
  mobileTabs.forEach((t) => t.classList.remove("activo"));
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function eliminarMovimiento(id) {
  const conf = confirm("¿Deseas eliminar este registro contable?");
  if (!conf) return;

  const idx = movimientos.findIndex((m) => m.id === id);
  if (idx === -1) return;

  movimientos.splice(idx, 1);
  actualizarDashboard();

  if (usuarioActual) {
    deleteDoc(doc(db, `users/${usuarioActual.uid}/movimientos`, id))
      .catch((err) => console.error("Error al eliminar en Firestore:", err));
  }
}

// --- CATEGORÍAS PERSONALIZADAS ---
const formularioCategoria = document.getElementById("form-categoria");
const inputNombreCategoria = document.getElementById("nombre-categoria");
const selectorTipoCategoria = document.getElementById("tipo-categoria");
const listaCategorias = document.getElementById("lista-categorias");

function actualizarSelectoresCategorias() {
  const tipoActual = formulario.elements["tipo"].value;
  const catActual = selectorCategoria.value;

  actualizarCategorias(tipoActual, catActual);

  const nombres = [
    ...new Set([
      ...categorias.map((c) => c.nombre),
      ...movimientos.map((m) => m.categoria),
    ]),
  ].sort((a, b) => a.localeCompare(b));

  const fActual = selectorFiltroCategoria.value;
  selectorFiltroCategoria.innerHTML = '<option value="todas">Todas las categorías</option>';

  nombres.forEach((n) => {
    const o = document.createElement("option");
    o.value = n;
    o.textContent = n;
    selectorFiltroCategoria.appendChild(o);
  });

  selectorFiltroCategoria.value = nombres.includes(fActual) ? fActual : "todas";
}

function mostrarCategoriasPersonalizadas() {
  listaCategorias.innerHTML = "";
  const custom = categorias.filter((c) => c.personalizada);

  if (custom.length === 0) {
    listaCategorias.innerHTML = `
      <div class="cream-empty-slate">
        <p class="empty-lead">No hay categorías personalizadas creadas aún</p>
      </div>
    `;
    return;
  }

  custom.forEach((c) => {
    const fila = document.createElement("div");
    fila.classList.add("custom-cat-row");
    fila.dataset.nombre = c.nombre;
    const iconSvg = obtenerIconoCategoria(c.nombre);

    fila.innerHTML = `
      <div class="custom-cat-left">
        <div class="cat-card-icon sm">${iconSvg}</div>
        <div>
          <span class="custom-cat-title">${escapeHTML(c.nombre)}</span>
          <span class="custom-cat-type">[${escapeHTML(c.tipo.toUpperCase())}]</span>
        </div>
      </div>
      <div style="display: flex; gap: 6px;">
        <button type="button" class="btn-micro-text" data-accion="editar">${ICONOS_SVG.edit} <span>Renombrar</span></button>
        <button type="button" class="btn-micro-text danger" data-accion="eliminar">${ICONOS_SVG.delete} <span>Eliminar</span></button>
      </div>
    `;

    listaCategorias.appendChild(fila);
  });
}

listaCategorias.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-accion]");
  if (!btn) return;

  const row = btn.closest(".custom-cat-row");
  const nombreActual = row.dataset.nombre;
  const cat = categorias.find((c) => c.nombre === nombreActual && c.personalizada);
  if (!cat) return;

  const accion = btn.dataset.accion;

  if (accion === "editar") {
    const nuevo = prompt("Nuevo nombre para la categoría:", cat.nombre);
    if (!nuevo || !nuevo.trim()) return;

    const nLimpio = nuevo.trim();
    if (categorias.some((c) => c !== cat && c.nombre.toLowerCase() === nLimpio.toLowerCase())) {
      alert("Ya existe una categoría con ese nombre.");
      return;
    }

    const nAntiguo = cat.nombre;
    cat.nombre = nLimpio;

    movimientos.forEach((m) => {
      if (m.categoria === nAntiguo) m.categoria = nLimpio;
    });

    actualizarSelectoresCategorias();
    mostrarCategoriasPersonalizadas();
    actualizarDashboard();

    if (usuarioActual) {
      setDoc(doc(db, `users/${usuarioActual.uid}/categorias`, normalizarClave(nLimpio)), {
        nombre: nLimpio,
        tipo: cat.tipo,
        personalizada: true
      }).catch(err => console.error("Error al actualizar categoría en Firestore:", err));

      if (normalizarClave(nAntiguo) !== normalizarClave(nLimpio)) {
        deleteDoc(doc(db, `users/${usuarioActual.uid}/categorias`, normalizarClave(nAntiguo)))
          .catch(err => console.error("Error al remover categoría previa:", err));
      }
    }
  }

  if (accion === "eliminar") {
    if (!confirm(`¿Eliminar la categoría "${cat.nombre}"?`)) return;
    const catNombre = cat.nombre;
    const idx = categorias.indexOf(cat);
    if (idx !== -1) categorias.splice(idx, 1);

    actualizarSelectoresCategorias();
    mostrarCategoriasPersonalizadas();
    actualizarDashboard();

    if (usuarioActual) {
      deleteDoc(doc(db, `users/${usuarioActual.uid}/categorias`, normalizarClave(catNombre)))
        .catch(err => console.error("Error al eliminar categoría en Firestore:", err));
    }
  }
});

formularioCategoria.addEventListener("submit", (e) => {
  e.preventDefault();
  const nombre = inputNombreCategoria.value.trim();
  const tipo = selectorTipoCategoria.value;

  if (!nombre) return;

  if (categorias.some((c) => c.nombre.toLowerCase() === nombre.toLowerCase())) {
    alert("Ya existe esa categoría.");
    return;
  }

  const nuevaCat = {
    nombre,
    tipo,
    personalizada: true,
  };

  categorias.push(nuevaCat);

  formularioCategoria.reset();
  actualizarSelectoresCategorias();
  mostrarCategoriasPersonalizadas();

  if (usuarioActual) {
    setDoc(doc(db, `users/${usuarioActual.uid}/categorias`, normalizarClave(nombre)), nuevaCat)
      .catch(err => console.error("Error al guardar categoría en Firestore:", err));
  }
});

// --- CSV & RESET ---
const btnExportarCSV = document.getElementById("btn-exportar-csv");
const btnBorrarTodo = document.getElementById("btn-borrar-todo");

btnExportarCSV.addEventListener("click", () => {
  if (movimientos.length === 0) {
    alert("No hay registros para exportar.");
    return;
  }

  const cols = ["ID", "Fecha", "Tipo", "Categoría", "Descripción", "Método", "Monto"];
  const rows = movimientos.map((m) => [
    `"${m.id}"`,
    `"${m.fecha}"`,
    `"${m.tipo}"`,
    `"${m.categoria}"`,
    `"${(m.descripcion || "").replace(/"/g, '""')}"`,
    `"${NOMBRES_METODOS[m.metodoPago] || m.metodoPago}"`,
    m.cantidad.toFixed(2),
  ]);

  const csv = "\uFEFF" + [cols.join(","), ...rows.map((r) => r.join(","))].join("\r\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `dpay_reporte_${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
});

if (btnBorrarTodo) {
  btnBorrarTodo.addEventListener("click", () => {
    if (!confirm("¿Restablecer datos a los ejemplos de muestra iniciales?")) return;
    movimientos = [...MOVIMIENTOS_DEFAULT];
    actualizarDashboard();
    actualizarSelectoresCategorias();
  });
}

// INICIALIZACIÓN
actualizarSelectoresCategorias();
mostrarCategoriasPersonalizadas();
actualizarDashboard();

// --- LÓGICA DE AUTENTICACIÓN FIREBASE Y SINCRONIZACIÓN ---
const modalAuth = document.getElementById("modal-auth");
const btnAuthHeader = document.getElementById("btn-auth-header");
const labelAuthUser = document.getElementById("label-auth-user");
const btnCerrarModalAuth = document.getElementById("btn-cerrar-modal-auth");
const formAuth = document.getElementById("form-auth");
const authEmail = document.getElementById("auth-email");
const authPassword = document.getElementById("auth-password");
const btnAuthGoogle = document.getElementById("btn-auth-google");
const btnToggleAuthMode = document.getElementById("btn-toggle-auth-mode");
const authModalTitle = document.getElementById("auth-modal-title");
const authModalDesc = document.getElementById("auth-modal-desc");
const btnSubmitAuth = document.getElementById("btn-submit-auth");
const errorAuth = document.getElementById("error-auth");
const syncStatusText = document.getElementById("sync-status-text");
const btnPerfilAuth = document.getElementById("btn-perfil-auth");
const btnPerfilLogout = document.getElementById("btn-perfil-logout");

let modoRegistro = false;

function abrirModalAuth(esRegistro = false) {
  modoRegistro = esRegistro;
  actualizarVistaModalAuth();
  if (errorAuth) errorAuth.textContent = "";
  if (modalAuth) {
    modalAuth.hidden = false;
    modalAuth.removeAttribute("hidden");
  }
}

function cerrarModalAuth() {
  if (modalAuth) {
    modalAuth.hidden = true;
    modalAuth.setAttribute("hidden", "");
  }
  if (formAuth) formAuth.reset();
  if (errorAuth) errorAuth.textContent = "";
}

function actualizarVistaModalAuth() {
  if (modoRegistro) {
    if (authModalTitle) authModalTitle.textContent = "Crear Cuenta";
    if (authModalDesc) authModalDesc.textContent = "Empieza a gestionar tus finanzas y sincronízalas en la nube.";
    if (btnSubmitAuth) btnSubmitAuth.querySelector("span").textContent = "Registrarme";
    if (btnToggleAuthMode) btnToggleAuthMode.textContent = "¿Ya tienes cuenta? Inicia sesión aquí";
  } else {
    if (authModalTitle) authModalTitle.textContent = "Iniciar Sesión";
    if (authModalDesc) authModalDesc.textContent = "Sincroniza tus finanzas en la nube y accede desde cualquier dispositivo.";
    if (btnSubmitAuth) btnSubmitAuth.querySelector("span").textContent = "Ingresar";
    if (btnToggleAuthMode) btnToggleAuthMode.textContent = "¿No tienes cuenta? Regístrate aquí";
  }
}

if (btnAuthHeader) {
  btnAuthHeader.addEventListener("click", () => {
    if (usuarioActual) {
      cambiarPantalla("perfil");
    } else {
      abrirModalAuth(false);
    }
  });
}

if (btnPerfilAuth) btnPerfilAuth.addEventListener("click", () => abrirModalAuth(false));
if (btnCerrarModalAuth) btnCerrarModalAuth.addEventListener("click", cerrarModalAuth);

if (btnToggleAuthMode) {
  btnToggleAuthMode.addEventListener("click", () => {
    modoRegistro = !modoRegistro;
    actualizarVistaModalAuth();
  });
}

// Login con Google
if (btnAuthGoogle) {
  btnAuthGoogle.addEventListener("click", async () => {
    try {
      if (errorAuth) errorAuth.textContent = "";
      await signInWithPopup(auth, googleProvider);
      cerrarModalAuth();
    } catch (err) {
      console.error(err);
      if (errorAuth) errorAuth.textContent = "Error al autenticar con Google: " + err.message;
    }
  });
}

// Login / Registro con Correo
if (formAuth) {
  formAuth.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = authEmail.value.trim();
    const password = authPassword.value;

    if (!email || !password) {
      if (errorAuth) errorAuth.textContent = "Por favor completa todos los campos.";
      return;
    }

    try {
      if (errorAuth) errorAuth.textContent = "";
      if (modoRegistro) {
        await createUserWithEmailAndPassword(auth, email, password);
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
      cerrarModalAuth();
    } catch (err) {
      console.error(err);
      let msg = "Ocurrió un error: " + err.message;
      if (err.code === "auth/email-already-in-use") msg = "Ese correo ya está registrado.";
      if (err.code === "auth/invalid-credential" || err.code === "auth/wrong-password" || err.code === "auth/user-not-found") {
        msg = "Correo o contraseña incorrectos.";
      }
      if (err.code === "auth/weak-password") msg = "La contraseña debe tener al menos 6 caracteres.";
      if (errorAuth) errorAuth.textContent = msg;
    }
  });
}

// Cerrar sesión
if (btnPerfilLogout) {
  btnPerfilLogout.addEventListener("click", async () => {
    const confirmar = confirm("¿Cerrar sesión actual?");
    if (!confirmar) return;
    await signOut(auth);
  });
}

// Sincronización en tiempo real con Firestore
onAuthStateChanged(auth, (user) => {
  usuarioActual = user;

  if (desuscribirMovimientos) {
    desuscribirMovimientos();
    desuscribirMovimientos = null;
  }

  if (user) {
    const displayName = user.displayName || user.email.split("@")[0];
    if (labelAuthUser) labelAuthUser.textContent = displayName;
    if (btnPerfilAuth) btnPerfilAuth.style.display = "none";
    if (btnPerfilLogout) btnPerfilLogout.style.display = "inline-flex";

    if (syncStatusText) {
      syncStatusText.innerHTML = `// Sincronización en la nube (Activa)<br>const usuario = "${escapeHTML(user.email)}";<br>const status = "Conectado a Firestore (Sincronización en tiempo real)";`;
    }

    // Escuchar la colección de movimientos del usuario
    const q = query(collection(db, `users/${user.uid}/movimientos`), orderBy("fecha", "desc"));
    desuscribirMovimientos = onSnapshot(q, (snapshot) => {
      movimientos = [];
      snapshot.forEach((docSnap) => {
        movimientos.push({
          id: docSnap.id,
          ...docSnap.data()
        });
      });
      actualizarDashboard();
    }, (err) => {
      console.error("Error al escuchar movimientos:", err);
    });

    // Escuchar la colección de categorías personalizadas del usuario
    if (desuscribirCategorias) {
      desuscribirCategorias();
      desuscribirCategorias = null;
    }

    const qCat = collection(db, `users/${user.uid}/categorias`);
    desuscribirCategorias = onSnapshot(qCat, (snapshot) => {
      // Remover personalizadas previas para no duplicar
      for (let i = categorias.length - 1; i >= 0; i--) {
        if (categorias[i].personalizada) {
          categorias.splice(i, 1);
        }
      }
      snapshot.forEach((docSnap) => {
        const catData = docSnap.data();
        if (!categorias.some(c => c.nombre.toLowerCase() === catData.nombre.toLowerCase())) {
          categorias.push(catData);
        }
      });
      actualizarSelectoresCategorias();
      mostrarCategoriasPersonalizadas();
    }, (err) => {
      console.error("Error al escuchar categorías:", err);
    });

    // Escuchar bandeja de movimientos detectados por notificación
    if (desuscribirDetectados) {
      desuscribirDetectados();
      desuscribirDetectados = null;
    }

    const qDet = query(collection(db, `users/${user.uid}/detectados`), orderBy("fecha", "desc"));
    desuscribirDetectados = onSnapshot(qDet, (snapshot) => {
      movimientosDetectados = [];
      snapshot.forEach((docSnap) => {
        movimientosDetectados.push({
          id: docSnap.id,
          ...docSnap.data()
        });
      });
      renderizarDetectados();
    }, (err) => {
      console.error("Error al escuchar detectados:", err);
    });

    if (notificacionPendienteURL) {
      const txt = notificacionPendienteURL;
      notificacionPendienteURL = null;
      agregarMovimientoDetectado(txt);
    }

  } else {
    if (desuscribirCategorias) {
      desuscribirCategorias();
      desuscribirCategorias = null;
    }
    if (desuscribirDetectados) {
      desuscribirDetectados();
      desuscribirDetectados = null;
    }
    movimientosDetectados = [];
    renderizarDetectados();
    // Limpiar categorías personalizadas al salir
    for (let i = categorias.length - 1; i >= 0; i--) {
      if (categorias[i].personalizada) categorias.splice(i, 1);
    }
    actualizarSelectoresCategorias();
    mostrarCategoriasPersonalizadas();

    if (labelAuthUser) labelAuthUser.textContent = "Iniciar Sesión";
    if (btnPerfilAuth) btnPerfilAuth.style.display = "inline-flex";
    if (btnPerfilLogout) btnPerfilLogout.style.display = "none";

    if (syncStatusText) {
      syncStatusText.innerHTML = `// Sincronización en la nube (Paso 5)<br>const provider = "Firebase Auth & Firestore";<br>const status = "Desconectado (Inicia sesión para sincronizar)";`;
    }

    movimientos = [...MOVIMIENTOS_DEFAULT];
    actualizarDashboard();
  }
});

// Registro de Service Worker para PWA
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch((err) => {
      console.warn("Fallo al registrar Service Worker:", err);
    });
  });
}

// ==========================================
// DETECCIÓN AUTOMÁTICA DE PAGOS POR NOTIFICACIÓN
// ==========================================
const bloqueDetectados = document.getElementById("bloque-detectados");
const listaDetectados = document.getElementById("lista-detectados");
const badgeDetectadosCount = document.getElementById("badge-detectados-count");
const modalDetectar = document.getElementById("modal-detectar");
const inputTextoNotificacion = document.getElementById("input-texto-notificacion");
const errorDetectar = document.getElementById("error-detectar");
const btnProcesarNotificacion = document.getElementById("btn-procesar-notificacion");
const btnCerrarModalDetectar = document.getElementById("btn-cerrar-modal-detectar");
const btnAbrirDetectarDash = document.getElementById("btn-abrir-detectar-dash");
const btnAbrirDetectarPerfil = document.getElementById("btn-abrir-detectar-perfil");

function abrirModalDetectar() {
  if (errorDetectar) errorDetectar.textContent = "";
  if (modalDetectar) {
    modalDetectar.hidden = false;
    modalDetectar.removeAttribute("hidden");
  }
  if (inputTextoNotificacion) inputTextoNotificacion.focus();
}

function cerrarModalDetectar() {
  if (modalDetectar) {
    modalDetectar.hidden = true;
    modalDetectar.setAttribute("hidden", "");
  }
  if (inputTextoNotificacion) inputTextoNotificacion.value = "";
  if (errorDetectar) errorDetectar.textContent = "";
}

if (btnAbrirDetectarDash) btnAbrirDetectarDash.addEventListener("click", abrirModalDetectar);
if (btnAbrirDetectarPerfil) btnAbrirDetectarPerfil.addEventListener("click", abrirModalDetectar);
if (btnCerrarModalDetectar) btnCerrarModalDetectar.addEventListener("click", cerrarModalDetectar);

function parsearNotificacionBancaria(texto) {
  const limpio = (texto || "").trim();
  const lower = normalizarClave(limpio);

  // 1. Extraer monto (soporta Q 125.50, Q1,250.00, GTQ 50, $20.00, por 89.90)
  const regexMonto = /(?:q|gtq|\$|usd|por|monto[:\s]*)\s*([\d,]+(?:\.\d{1,2})?)/i;
  const matchMonto = limpio.match(regexMonto) || limpio.match(/([\d,]+\.\d{2})/);
  if (!matchMonto) return null;

  const cantidad = parseFloat(matchMonto[1].replace(/,/g, ""));
  if (isNaN(cantidad) || cantidad <= 0) return null;

  // 2. Determinar tipo (ingreso vs gasto)
  const palabrasIngreso = ["deposito", "recibid", "abono", "nomina", "salario", "ingreso", "acredito"];
  const tipo = palabrasIngreso.some((p) => lower.includes(p)) ? "ingreso" : "gasto";

  // 3. Determinar método de pago
  let metodoPago = "debito";
  if (lower.includes("credito")) metodoPago = "credito";
  else if (lower.includes("transferencia") || lower.includes("ach")) metodoPago = "transferencia";
  else if (lower.includes("efectivo") || lower.includes("cajero") || lower.includes("retiro")) metodoPago = "efectivo";

  // 4. Extraer comercio / descripción
  let descripcion = "Movimiento detectado";
  const matchComercio = limpio.match(/(?:\ben\b|\bcomercio\b|\bestablecimiento\b)\s+([A-Za-z0-9ÁÉÍÓÚáéíóúÑñ\s.&-]{2,35})/i);
  if (matchComercio && matchComercio[1]) {
    descripcion = matchComercio[1].split(/\b(?:con|el|por|tarjeta|fecha|el dia)\b/i)[0].trim();
  } else {
    descripcion = limpio.slice(0, 40).trim();
  }

  // 5. Sugerir categoría
  let categoria = tipo === "ingreso" ? "Otros" : "Compras";
  const mapaCategorias = [
    { cat: "Comida", keys: ["restaurante", "cafe", "starbucks", "mcdonald", "burger", "pizza", "pedidosya", "ubereats", "comida", "almuerzo", "cena"] },
    { cat: "Transporte", keys: ["uber", "indrive", "gasolinera", "shell", "texaco", "puma", "transporte", "peaje", "parqueo"] },
    { cat: "Salud", keys: ["farmacia", "cruz verde", "galeno", "hospital", "clinica", "medico", "salud"] },
    { cat: "Entretenimiento", keys: ["netflix", "spotify", "cine", "cinepolis", "steam", "playstation", "youtube"] },
    { cat: "Hogar", keys: ["energia", "eegsa", "agua", "internet", "claro", "tigo", "alquiler", "ferreteria"] },
    { cat: "Salario", keys: ["nomina", "salario", "sueldo", "planilla"] },
    { cat: "Ventas", keys: ["venta", "cliente", "pago recibido"] },
  ];

  for (const regla of mapaCategorias) {
    if (regla.keys.some((k) => lower.includes(k))) {
      categoria = regla.cat;
      break;
    }
  }

  return {
    id: typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : `det-${Date.now()}`,
    tipo,
    cantidad,
    categoria,
    descripcion,
    fecha: new Date().toISOString().split("T")[0],
    metodoPago,
    textoOriginal: limpio,
  };
}

function esPosibleDuplicado(candidato) {
  const mismoDiaYMonto = (item) =>
    Number(item.cantidad) === Number(candidato.cantidad) &&
    item.fecha === candidato.fecha &&
    item.tipo === candidato.tipo;

  return (
    movimientos.some(mismoDiaYMonto) ||
    movimientosDetectados.some((d) => d.id !== candidato.id && mismoDiaYMonto(d))
  );
}

function agregarMovimientoDetectado(texto) {
  const parsed = parsearNotificacionBancaria(texto);
  if (!parsed) return false;

  movimientosDetectados.unshift(parsed);
  renderizarDetectados();

  if (usuarioActual) {
    setDoc(doc(db, `users/${usuarioActual.uid}/detectados`, parsed.id), parsed)
      .catch((err) => console.error("Error al guardar detectado en Firestore:", err));
  }
  return true;
}

function confirmarDetectado(id) {
  const det = movimientosDetectados.find((d) => d.id === id);
  if (!det) return;

  const nuevoMov = {
    id: det.id,
    tipo: det.tipo,
    cantidad: Number(det.cantidad),
    categoria: det.categoria,
    descripcion: det.descripcion,
    fecha: det.fecha,
    metodoPago: det.metodoPago,
  };

  movimientos.unshift(nuevoMov);
  movimientosDetectados = movimientosDetectados.filter((d) => d.id !== id);
  actualizarDashboard();
  renderizarDetectados();

  if (usuarioActual) {
    setDoc(doc(db, `users/${usuarioActual.uid}/movimientos`, nuevoMov.id), nuevoMov)
      .catch((err) => console.error("Error al confirmar movimiento:", err));
    deleteDoc(doc(db, `users/${usuarioActual.uid}/detectados`, id))
      .catch((err) => console.error("Error al limpiar detectado:", err));
  }
}

function editarDetectado(id) {
  const det = movimientosDetectados.find((d) => d.id === id);
  if (!det) return;

  movimientoEditandoId = null;
  pantallaAnterior = "dashboard";

  formulario.elements["tipo"].value = det.tipo;
  formulario.elements["monto"].value = det.cantidad;
  actualizarCategorias(det.tipo, det.categoria);
  formulario.elements["descripcion"].value = det.descripcion || "";
  formulario.elements["fecha"].value = det.fecha;
  formulario.elements["metodoPago"].value = det.metodoPago;

  const btnSubmit = formulario.querySelector('button[type="submit"] span');
  if (btnSubmit) btnSubmit.textContent = "Confirmar y guardar";

  pantallas.forEach((p) => (p.hidden = true));
  formularioMovimiento.hidden = false;
  window.scrollTo({ top: 0, behavior: "smooth" });

  descartarDetectado(id, true);
}

function descartarDetectado(id, silencioso = false) {
  if (!silencioso && !confirm("¿Descartar esta notificación detectada?")) return;
  movimientosDetectados = movimientosDetectados.filter((d) => d.id !== id);
  renderizarDetectados();

  if (usuarioActual) {
    deleteDoc(doc(db, `users/${usuarioActual.uid}/detectados`, id))
      .catch((err) => console.error("Error al descartar detectado:", err));
  }
}

function renderizarDetectados() {
  if (!bloqueDetectados || !listaDetectados) return;

  if (movimientosDetectados.length === 0) {
    bloqueDetectados.hidden = true;
    listaDetectados.innerHTML = "";
    return;
  }

  bloqueDetectados.hidden = false;
  if (badgeDetectadosCount) badgeDetectadosCount.textContent = String(movimientosDetectados.length);
  listaDetectados.innerHTML = "";

  movimientosDetectados.forEach((det) => {
    const duplicado = esPosibleDuplicado(det);
    const card = document.createElement("div");
    card.className = "detected-card-row";
    card.innerHTML = `
      <div class="detected-card-top">
        <div class="ledger-left">
          <div class="ledger-icon-box">${obtenerIconoCategoria(det.categoria)}</div>
          <div class="ledger-meta">
            <span class="ledger-title">${escapeHTML(det.descripcion)} ${duplicado ? '<span class="badge-duplicado">Posible duplicado</span>' : ""}</span>
            <span class="ledger-sub">${escapeHTML(det.categoria)} · ${escapeHTML(NOMBRES_METODOS[det.metodoPago] || det.metodoPago)} · ${formatearFecha(det.fecha)}</span>
          </div>
        </div>
        <span class="ledger-amount ${det.tipo === "ingreso" ? "pos" : "neg"}">
          ${det.tipo === "ingreso" ? "+" : "-"}${formatearMoneda(det.cantidad)}
        </span>
      </div>
      <div class="detected-raw-text" title="${escapeHTML(det.textoOriginal)}">${escapeHTML(det.textoOriginal)}</div>
      <div class="detected-actions">
        <button type="button" class="btn-black-pill small-pill btn-confirmar-det"><span>Confirmar</span></button>
        <button type="button" class="btn-ghost-pill small-pill btn-editar-det"><span>Editar</span></button>
        <button type="button" class="btn-ghost-pill danger-pill small-pill btn-descartar-det"><span>Descartar</span></button>
      </div>
    `;

    card.querySelector(".btn-confirmar-det").addEventListener("click", () => confirmarDetectado(det.id));
    card.querySelector(".btn-editar-det").addEventListener("click", () => editarDetectado(det.id));
    card.querySelector(".btn-descartar-det").addEventListener("click", () => descartarDetectado(det.id));
    listaDetectados.appendChild(card);
  });
}

if (btnProcesarNotificacion) {
  btnProcesarNotificacion.addEventListener("click", () => {
    const texto = inputTextoNotificacion ? inputTextoNotificacion.value.trim() : "";
    if (!texto) {
      if (errorDetectar) errorDetectar.textContent = "Pega el texto de la notificación bancaria.";
      return;
    }

    const ok = agregarMovimientoDetectado(texto);
    if (!ok) {
      if (errorDetectar) errorDetectar.textContent = "No se detectó un monto válido (ej. Q 125.00).";
      return;
    }

    cerrarModalDetectar();
    cambiarPantalla("dashboard");
  });
}

// Capturar notificación entrante por URL (?notif=... o ?text=... desde Android Share / MacroDroid)
(function capturarNotificacionURL() {
  const params = new URLSearchParams(window.location.search);
  const textoNotif = params.get("notif") || params.get("text");
  if (!textoNotif) return;

  // Limpiar query string para no re-procesar al recargar
  window.history.replaceState({}, document.title, window.location.pathname);

  if (usuarioActual) {
    agregarMovimientoDetectado(textoNotif);
  } else {
    notificacionPendienteURL = textoNotif;
    agregarMovimientoDetectado(textoNotif);
  }
})();