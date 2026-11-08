# ᗡPay — Financial Intelligence

> Gestor personal de finanzas moderno, minimalista y con sincronización en la nube en tiempo real.

🌐 **Demo en vivo:** [https://dpay-finance.web.app](https://dpay-finance.web.app)

---

## 🚀 Características Principales

### 1. Panel de Control (Dashboard)
- **Saldo total con privacidad:** Botón para ocultar/mostrar cifras sensibles (`Q ••••••`).
- **Tendencia del período:** Comparación porcentual dinámica respecto al período anterior.
- **Tarjetas de flujo:** Ingresos y gastos del período seleccionado (Hoy, Esta semana, Este mes, Este año).
- **Últimos movimientos:** Listado cronológico en tiempo real.

### 2. Registro Rápido e Inteligente
- Selector segmentado de **Gasto** e **Ingreso**.
- Input hero de monto con tipografía monoespaciada para lectura financiera precisa.
- Cuadrícula táctil de categorías con iconos SVG minimalistas.
- Creación rápida de categorías personalizadas desde el mismo flujo.
- Selección de método de pago (Efectivo, Débito, Crédito, Transferencia).

### 3. Estadísticas Avanzadas
- Comparación porcentual de gastos e ingresos.
- **Categoría con mayor gasto:** Tarjeta destacada con porcentaje de impacto sobre el total.
- **Desglose visual:** Barras de distribución proporcionales por categoría.

### 4. Historial Completo y Filtrado
- Agrupación cronológica intuitiva (**Hoy**, **Ayer**, o fecha formal).
- Búsqueda en tiempo real por descripción o categoría.
- Filtros rápidos por chips y ordenamiento por fecha o monto.
- Edición y eliminación directa de cada movimiento con sincronización inmediata.

### 5. Nube, Cuentas y PWA
- **Autenticación segura:** Acceso con cuenta de Google o Correo/Contraseña con Firebase Auth.
- **Sincronización en tiempo real:** Persistencia multi-dispositivo vía Cloud Firestore.
- **PWA (Progressive Web App):** Instalable en teléfonos móviles y ordenadores con soporte offline vía Service Worker.
- **Exportación:** Descarga de movimientos a formato CSV para Excel o Google Sheets.

---

## 🛠️ Stack Tecnológico

- **Frontend:** HTML5 semántico, CSS3 moderno (Variables CSS, Glassmorphism, Mobile-First), JavaScript Vanilla (ES Modules).
- **Backend as a Service:** Firebase Authentication, Cloud Firestore (Reglas de seguridad por usuario).
- **Hosting:** Firebase Hosting (CDN Global, SSL Automático).
- **Offline / App:** Service Worker Cache API y Web App Manifest.

---

## 📂 Estructura del Proyecto

```text
├── index.html          # Estructura de la aplicación
├── manifest.json       # Manifiesto PWA para instalación nativa
├── sw.js               # Service Worker para caché y soporte offline
├── firebase.json       # Configuración de despliegue en Firebase Hosting
├── css/
│   └── style.css       # Sistema de diseño editorial/fintech responsive
├── js/
│   ├── app.js          # Lógica de negocio, cálculos y DOM
│   └── firebase.js     # Configuración e integración de Firebase
└── README.md           # Documentación técnica
```
