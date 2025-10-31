/* Cópialo y pégalo en un archivo llamado: script.js */
// ===============================================
// FUNCIONES DE ÁLGEBRA LINEAL
// ===============================================

function obtenerVector(prefix) {
    const x = parseFloat(document.getElementById(prefix + 'x').value);
    const y = parseFloat(document.getElementById(prefix + 'y').value);
    const z = parseFloat(document.getElementById(prefix + 'z').value);
    return [x, y, z];
}

function productoEscalar(u, v) {
    return u[0] * v[0] + u[1] * v[1] + u[2] * v[2];
}

function modulo(u) {
    return Math.sqrt(u[0] * u[0] + u[1] * u[1] + u[2] * u[2]);
}

// ===============================================
// FUNCIÓN DE CONVERSIÓN GMS (NUEVA)
// ===============================================

/**
 * Convierte grados decimales a formato Grados, Minutos, Segundos.
 * @param {number} gradosDecimales El ángulo en grados decimales.
 * @returns {string} El ángulo formateado como G° M' S".
 */
function convertirAGMS(gradosDecimales) {
    const grados = Math.floor(gradosDecimales);
    const minutosDecimales = (gradosDecimales - grados) * 60;
    const minutos = Math.floor(minutosDecimales);
    const segundos = ((minutosDecimales - minutos) * 60).toFixed(2);

    // ****** CORRECCIÓN AQUÍ ******
    // Se deben usar backticks (`)
    return `${grados}° ${minutos}' ${segundos}"`;
}

// ===============================================
// FUNCIÓN PRINCIPAL (CORREGIDA Y ACTUALIZADA)
// ===============================================

function calcularAngulo() {
    const u = obtenerVector('u');
    const v = obtenerVector('v');
    const PI = Math.PI;

    // 1. Producto Escalar
    const dotUV = productoEscalar(u, v);

    // ****** CORRECCIÓN AQUÍ ******
    // Se deben usar backticks (`)
    document.getElementById('resultado_dot').textContent = `(${u[0]}*${v[0]}) + (${u[1]}*${v[1]}) + (${u[2]}*${v[2]}) = ${dotUV.toFixed(4)}`;

    // 2. Magnitudes
    const modU = modulo(u);
    const modV = modulo(v);
    const productoMagnitudes = modU * modV;

    // Esta línea ya estaba correcta, usa backticks (`) y \n para saltos de línea
    document.getElementById('resultado_magnitudes').textContent =
        `|u| = ${modU.toFixed(4)}
|v| = ${modV.toFixed(4)}
|u| |v| = ${productoMagnitudes.toFixed(4)}`;

    // Verificar si la magnitud es cero
    if (productoMagnitudes === 0) {
        document.getElementById('resultado_dot').textContent = "ERROR: Uno o ambos vectores son el vector cero.";
        document.getElementById('resultado_cociente').textContent = "ERROR: División por cero.";
        document.getElementById('resultado_final').innerHTML = "🛑 CÁLCULO IMPOSIBLE 🛑";
        return;
    }

    // 3. Cociente (coseno del ángulo)
    let cociente = dotUV / productoMagnitudes;

    // Ajustar el cociente para evitar errores de coma flotante (debe estar entre -1 y 1)
    cociente = Math.max(-1, Math.min(1, cociente));

    // ****** CORRECCIÓN AQUÍ ******
    // Se deben usar backticks (`)
    document.getElementById('resultado_cociente').textContent =
        `${dotUV.toFixed(4)} / ${productoMagnitudes.toFixed(4)} = ${cociente.toFixed(4)}`;

    // 4. Calcular el ángulo (Arcocoseno)
    const anguloRadianes = Math.acos(cociente);
    const anguloGrados = anguloRadianes * (180 / PI);

    // 5. Mostrar Resultado Final (ACTUALIZADO A GMS)
    const anguloGMS = convertirAGMS(anguloGrados);

    // Esta sección ya estaba correcta
    document.getElementById('resultado_final').innerHTML =
        `   ${anguloGMS}
    <br>
    <span style="font-size: 0.6em; font-weight: normal; color: #f0f0f0;">
        (Equivale a ${anguloGrados.toFixed(4)}° en decimal)
    </span>
    <br>
    <span style="font-size: 0.6em; font-weight: normal; color: #87ceeb;">
        (${anguloRadianes.toFixed(4)} RADIANES)
    </span>`;
}

// Ejecutar al cargar la página
window.onload = calcularAngulo;