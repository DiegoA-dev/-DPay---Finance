# ᗡPay — Gestor Personal de Finanzas

Una aplicación web de finanzas personales moderna, rápida y visualmente distintiva creada con **HTML5**, **CSS3 (Custom Properties & Glassmorphism)** y **JavaScript Vanilla**.

## 🚀 Características Principales

### 1. Panel de Control (Dashboard)
- **Saldo total con privacidad:** Indicador de saldo disponible con botón para ocultar/mostrar cifras sensibles (`Q ••••••`).
- **Tendencia del período:** Comparación porcentual dinámica respecto al período anterior.
- **Tarjetas de flujo:** Ingresos y gastos del período seleccionado (Hoy, Esta semana, Este mes, Este año).
- **Últimos movimientos:** Listado de transacciones recientes con iconos semánticos y cifras coloreadas.

### 2. Registro Rápido de Movimientos
- Selector segmentado de **Gasto** e **Ingreso**.
- Input hero de monto con tipografía monoespaciada para lectura financiera precisa.
- Cuadrícula táctil de categorías con iconos representativos.
- Modal para creación inmediata de nuevas categorías.
- Asignación de fecha (predeterminada a hoy) y método de pago (Efectivo, Débito, Crédito, Transferencia).

### 3. Estadísticas Avanzadas (Conforme a diseño Wireframe)
- Tarjetas comparativas de gastos e ingresos con porcentajes de variación.
- **Categoría con mayor gasto:** Tarjeta destacada con icono, nombre, monto y porcentaje sobre el total de egresos.
- **Desglose de gastos por categoría:** Barras de progreso visuales con colores distintivos por categoría.

### 4. Historial Completo y Filtrado
- Agrupación cronológica intuitiva (**Hoy**, **Ayer**, o fecha formal).
- Búsqueda en tiempo real por descripción o categoría.
- Filtros rápidos tipo chip (Todos, Gastos, Ingresos).
- Filtros detallados por rango de fechas, categoría, método de pago y ordenamiento.
- Edición y eliminación directa de cada movimiento.

### 5. Perfil y Personalización
- Gestión de categorías personalizadas (crear, renombrar y eliminar).
- **Exportación a CSV:** Descarga directa de los datos en formato compatible con Excel / Google Sheets.

---

## 🎨 Principios de Diseño
- **Modo Oscuro Fintech:** Lienzo en obsidian `#090d14`, superficies con elevación y sutil luminiscencia en bordes.
- **Tipografía:** *Plus Jakarta Sans* para interfaz y *JetBrains Mono* con *tabular numerals* para balances y cifras.
- **Mobile-First:** Optimizado para interacción táctil en dispositivos móviles con marco centrado para pantallas de escritorio.
- **Rendimiento:** Animaciones aceleradas por hardware (`transform` y `opacity`) respetando la directiva de accesibilidad `prefers-reduced-motion`.

---

## 📂 Estructura del Proyecto

```text
├── index.html       # Estructura semántica completa
├── css/
│   └── style.css    # Tokens de diseño, maquetación responsive y animaciones
├── js/
│   └── app.js       # Lógica de cálculo, manipulación DOM y persistencia de estado
├── README.md        # Documentación del proyecto
```
