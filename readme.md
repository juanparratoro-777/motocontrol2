# MotoControl

MotoControl es una aplicación web diseñada para apoyar los procesos de inspección técnico-mecánica de carros y motocicletas en Centros de Diagnóstico Automotor (CDA). Centraliza el registro de vehículos, la evaluación de componentes, la identificación de fallas y el control básico de repuestos.

## Objetivo
Optimizar la eficiencia, organización y precisión de las operaciones del CDA mediante una interfaz clara y procesos automatizados.

## Funcionalidades incluidas
- Panel principal con indicadores diarios y estado operativo.
- Nueva inspección para carro o motocicleta.
- Evaluación de componentes según los criterios del archivo PSeInt original.
- Cálculo automático del resultado: aprobado o rechazado.
- Consulta y filtrado de inspecciones.
- Inventario de repuestos con alertas de bajo stock.
- Registro de nuevos repuestos y actualización de cantidades.
- Reportes visuales de actividad y tipos de defecto.
- Persistencia de datos en el navegador mediante `localStorage`.
- Diseño responsive y tema claro/oscuro.

## Criterio de aprobación
- Un vehículo no pasa si presenta al menos un defecto grave.
- Un vehículo no pasa si presenta cinco o más defectos leves.
- En cualquier otro caso, el vehículo pasa.

## Ejecución
Abra el archivo `index.html` en un navegador moderno. Para una ejecución local más estable, publique la carpeta con Live Server o con un servidor estático.

Ejemplo con Python:

```powershell
python -m http.server 5500
```

Luego visite `http://localhost:5500`.

## Tecnologías
- HTML5
- CSS3
- JavaScript

## Archivos principales
- `index.html`: estructura de la aplicación.
- `styles.css`: estilos e interfaz responsive.
- `app.js`: navegación, inspecciones, inventario y persistencia.
- `PROGRESO.md`: estado y pendientes del proyecto.