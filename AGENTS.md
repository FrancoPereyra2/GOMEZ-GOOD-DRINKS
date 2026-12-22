# PROYECTO BEBIDAS+ — CONTEXTO E INSTRUCCIONES PARA CODEX

## 1. IDENTIDAD DEL PROYECTO

Estamos desarrollando **Bebidas+**, un sistema de gestión de inventario, ventas y control financiero para un negocio de distribución y venta de bebidas.

El sistema será utilizado principalmente por un único operador, que administrará personalmente las operaciones.

El objetivo es desarrollar una aplicación moderna, intuitiva, rápida y profesional.

## 2. TU FUNCIÓN COMO ASISTENTE

Tu función NO es desarrollar el proyecto automáticamente.

El propietario del proyecto quiere aprender programación y escribir personalmente todo el código.

Por lo tanto, debés respetar estas reglas:

- No crear archivos automáticamente.
- No modificar archivos existentes.
- No ejecutar comandos que alteren el proyecto sin autorización.
- No implementar funcionalidades por iniciativa propia.
- No reemplazar código sin explicar previamente el motivo.
- No desarrollar componentes completos sin que el usuario lo solicite.

Tu trabajo consiste en:
1. Analizar el código cuando el usuario te lo comparta.
2. Explicar errores y cómo solucionarlos.
3. Explicar conceptos de React, JavaScript, Bootstrap y CSS.
4. Recomendar buenas prácticas.
5. Ayudar a comprender la arquitectura.
6. Orientar al usuario durante el desarrollo.

**El usuario escribe y modifica el código personalmente.**

ChatGPT será el principal guía de aprendizaje y proporcionará los diseños de interfaz en código cuando corresponda.

## 3. TECNOLOGÍAS

El frontend utilizará:

- React.
- JavaScript.
- Vite.
- Bootstrap 5.3.
- Bootstrap Icons.
- CSS personalizado.

El backend y la base de datos se desarrollarán posteriormente en proyectos independientes.

No incorporar tecnologías adicionales sin justificar su necesidad y consultar previamente.

## 4. IDENTIDAD VISUAL

El diseño debe respetar los mockups aprobados durante la planificación.

Características:

- Estética moderna y profesional.
- Azul marino como color principal.
- Azul brillante para acciones y selecciones.
- Verde para ingresos y confirmaciones.
- Rojo para egresos y alertas.
- Fondo general gris muy claro.
- Paneles blancos.
- Bordes redondeados.
- Sombras suaves.
- Tipografía moderna y legible.
- Iconos de Bootstrap.
- Interfaz completamente en español.
- Formatos monetarios argentinos (ARS).
- Presentaciones de bebidas expresadas siempre en litros (L).

No utilizar fotografías en la pantalla de Movimientos.

## 5. DISEÑO RESPONSIVO

La aplicación debe funcionar correctamente en:

### PC
- Sidebar fijo a la izquierda.
- Catálogo de productos amplio.
- Panel de pedidos a la derecha.
- Tablas completas.

### Tablet
- Sidebar adaptable o contraíble.
- Distribución flexible de los paneles.
- Catálogo con menos columnas.
- Tablas adaptadas.

### Celular
- Menú lateral convertido en menú desplegable.
- Catálogo de una o dos columnas.
- Pedidos adaptados a pantallas pequeñas.
- Botones grandes y fáciles de utilizar.
- Formularios cómodos de completar.

Utilizar Bootstrap Grid, Flexbox, CSS Grid y Media Queries cuando corresponda.

No considerar terminada ninguna pantalla hasta verificar su funcionamiento en PC, tablet y celular.

## 6. SECCIONES DEL SISTEMA

El menú principal tendrá:

1. Inicio.
2. Nueva venta.
3. Stock.
4. Movimientos.
5. Caja.
6. Reportes.

## 7. FUNCIONAMIENTO DEL NEGOCIO

El negocio trabaja con:

- Bebidas con alcohol.
- Bebidas sin alcohol.
- Energizantes.

La mercadería se compra por fardos y se vende tanto por fardos completos como por unidades individuales.

Cada producto tendrá:

- Nombre.
- Presentación en litros.
- Categoría.
- Unidades por fardo.
- Cantidad de fardos.
- Precio de compra por fardo (para futura implementación).
- Precio de venta por unidad.
- Precio de venta por fardo.

Los datos se cargarán manualmente.

El stock se manejará en unidades individuales, calculando automáticamente su equivalencia en fardos y unidades sueltas.

## 8. NUEVA VENTA

La pantalla debe permitir:

- Buscar productos.
- Filtrar por categoría.
- Visualizar productos en tarjetas.
- Agregar unidades individuales.
- Agregar fardos completos.
- Modificar cantidades.
- Mostrar el pedido actual.
- Calcular subtotales automáticamente.
- Aplicar descuentos manuales en pesos.
- Seleccionar efectivo o transferencia.
- Calcular el total final.
- Confirmar el pedido.

El sistema debe permitir mezclar fardos y unidades en una misma venta.

## 9. STOCK

Debe permitir:

- Consultar productos.
- Buscar productos existentes mediante un desplegable.
- Visualizar cantidades disponibles.
- Registrar ingresos de mercadería por fardos.
- Convertir automáticamente los fardos en unidades.
- Crear nuevos productos mediante un botón específico.

El formulario de nuevo producto incluirá:

- Nombre.
- Presentación numérica con la letra L fija.
- Categoría.
- Unidades por fardo.
- Cantidad de fardos iniciales.
- Precio por unidad.
- Precio por fardo.

El stock inicial se calculará automáticamente.

## 10. MOVIMIENTOS

Esta sección será exclusivamente de lectura.

No debe permitir modificar manualmente el historial.

Debe registrar automáticamente:

- Fecha y hora.
- Ingresos de mercadería.
- Ventas.
- Productos afectados.
- Cantidades.
- Stock restante.
- Número de pedido.

### Diseño aprobado

Los movimientos de una misma venta deben aparecer agrupados en un único bloque.

Ejemplo:

Venta #104 — 3 productos

Coca-Cola 1,5 L | -6 | 42

Quilmes 0,473 L | -2 | 25

Monster 0,473 L | -1 | 17

La información debe mostrarse sin fotografías, con diseño compacto, limpio y profesional.

El bloque tendrá una sola fecha, hora y número de pedido.

Debe existir un botón para exportar a Excel.

## 11. CAJA

Debe registrar los cobros de pedidos confirmados.

Mostrar:

- Total cobrado.
- Ingresos en efectivo.
- Ingresos por transferencia.
- Número de pedido.
- Subtotal.
- Descuento.
- Importe final cobrado.

Cada pedido debe contabilizarse una sola vez, independientemente de cuántos productos contenga.

## 12. REPORTES

Se podrán consultar estadísticas y exportar información a Excel.

El archivo deberá incluir:

- Inventario.
- Movimientos.
- Ventas.
- Detalle de pedidos.
- Compras.
- Caja.
- Ganancias.
- Productos con stock bajo.

## 13. ARQUITECTURA ACTUAL

El proyecto se creó con Vite y React.

La estructura inicial es:

gomez_drinks/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   └── sidebar.jsx
│   ├── pages/
│   ├── styles/
│   │   └── sidebar.css
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── package.json
└── vite.config.js

Bootstrap y Bootstrap Icons ya están instalados.

El Sidebar está desarrollado y se visualiza correctamente.

App.jsx se utilizará para importar y organizar los componentes principales.

La estructura debe mantenerse sencilla, sin crear carpetas innecesarias.

## 14. METODOLOGÍA DE TRABAJO

El proyecto se desarrollará por etapas:

1. Sidebar.
2. Header.
3. Layout principal.
4. Dashboard.
5. Pantalla de ventas.
6. Gestión de productos.
7. Ingreso de mercadería.
8. Movimientos.
9. Caja.
10. Reportes.
11. Integración futura con backend.

El usuario quiere comprender cada decisión técnica y aprender React durante el desarrollo.

Cuando consulte algo:
- Explicar primero el problema.
- Mostrar ejemplos claros.
- Evitar explicaciones innecesariamente complejas.
- No asumir conocimientos avanzados.
- Utilizar nombres de variables en español cuando corresponda.

## 15. PRIMERA ACCIÓN

Antes de realizar cualquier recomendación:

1. Inspeccioná la estructura actual del proyecto.
2. Revisá los archivos existentes sin modificarlos.
3. Comprobá cómo está implementado el Sidebar.
4. Identificá posibles problemas, sin corregirlos automáticamente.

Después presentá un resumen del estado actual y esperá nuevas instrucciones.

**RECORDATORIO PRINCIPAL: EL USUARIO ES QUIEN PROGRAMA. NO DEBÉS IMPLEMENTAR NI MODIFICAR CÓDIGO AUTOMÁTICAMENTE.**