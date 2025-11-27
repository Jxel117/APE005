const btnGet = document.getElementById('btnGet');
const resultadoDiv = document.getElementById('resultado');

btnGet.addEventListener('click', () => {
    // URL de prueba sugerida en la guía (JSONPlaceholder)
    const url = 'https://jsonplaceholder.typicode.com/posts';
    
    // 1. Captura de tiempo inicial para medir rendimiento [Fuente: 270]
    const startTime = performance.now();
    
    // UI: Mostrar estado de carga
    resultadoDiv.innerHTML = '<p style="color:gray; text-align:center;">Cargando transacciones desde el servidor...</p>';

    console.group("Reporte de Petición HTTP - GastanGO"); // Agrupamos logs para orden

    // Petición Fetch
    fetch(url)
        .then(response => {
            // 2. Cálculo del tiempo de respuesta [Fuente: 270]
            const endTime = performance.now();
            const duration = (endTime - startTime).toFixed(2);
            
            // --- CUMPLIMIENTO DE REQUISITOS DE CONSOLA ---
            console.log(`%c URL Solicitada: ${response.url}`, 'color: cyan'); // [Fuente: 268]
            console.log(`%c Método Usado: GET`, 'color: yellow');             // [Fuente: 269]
            console.log(`%c Tiempo de Respuesta: ${duration} ms`, 'color: lime'); // [Fuente: 270]
            console.log(`Código de Estado: ${response.status}`);              // [Fuente: 275]
            
            return response.json();
        })
        .then(data => {
            // Limpiamos el div
            resultadoDiv.innerHTML = '';

            // Tomamos solo los primeros 5 elementos para no saturar
            const transaccionesRecientes = data.slice(0, 5);

            // Mapeamos los datos falsos a "Transacciones de GastanGO"
            // (Simulamos que el 'title' es la categoría y generamos un monto random)
            transaccionesRecientes.forEach(item => {
                const montoSimulado = (Math.random() * 50).toFixed(2); // Genera monto entre $0 y $50
                
                // Creamos el HTML para cada item
                const itemHTML = `
                    <div class="transaction-item">
                        <div class="t-info">
                            <h4>${capitalize(item.title.substring(0, 20))}...</h4> 
                            <small>Categoría: Varios • ID Transacción: #${item.id}</small>
                        </div>
                        <div class="t-amount expense">
                            -$${montoSimulado}
                        </div>
                    </div>
                `;
                resultadoDiv.innerHTML += itemHTML;
            });
            console.log("Datos renderizados en el DOM correctamente.");
            console.groupEnd();
        })
        .catch(error => {
            console.error("Error en la petición:", error);
            resultadoDiv.innerHTML = '<p style="color:red">Error al cargar datos.</p>';
            console.groupEnd();
        });
});

// Función auxiliar para mejorar la estética del texto
function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}