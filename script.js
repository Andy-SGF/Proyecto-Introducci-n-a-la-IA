const apiKey = 'Ingresa aqui la api del manual';  // Reemplaza con tu clave de API de DeepAI

// Función para manejar la solicitud y mostrar la imagen
document.getElementById('imageForm').addEventListener('submit', async function(event) {
    event.preventDefault();  // Evita que el formulario recargue la página

    const userPrompt = document.getElementById('userPrompt').value.trim();

    if (!userPrompt) {
        alert('Por favor, ingresa una descripción para generar la imagen.');
        return;
    }

    // Muestra un mensaje de carga mientras se procesa la imagen
    const imageContainer = document.getElementById('imageContainer');
    imageContainer.innerHTML = `<p class="text-black-600 text-2xl font-bold">Generando imagen...</p>`;

    try {
        // Realizamos la solicitud a la API de DeepAI
        const response = await fetch('https://api.deepai.org/api/text2img', {
            method: 'POST',
            headers: {
                'Api-Key': apiKey,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ text: userPrompt }),
        });

        const data = await response.json();

        // Imprimir la respuesta completa en la consola para depurar
        console.log('Respuesta de la API:', data);

        if (data.output_url) {
            // Si la respuesta es exitosa, mostramos la imagen
            const imgElement = document.createElement('img');
            imgElement.src = data.output_url;
            imgElement.alt = 'Imagen generada por AI';
            imgElement.classList.add('w-full', 'h-full', 'object-contain', 'rounded-lg');  // Usamos object-contain

            // Limpiar el contenedor y añadir la nueva imagen
            imageContainer.innerHTML = '';  // Limpiar contenedor de cualquier contenido previo
            imageContainer.appendChild(imgElement);
        } else {
            // Si no se recibe una URL de imagen en la respuesta, muestra el error detallado
            imageContainer.innerHTML = `<p class="text-red-600 bg-stone-800 inline-block flex justify-center px-2 py-1 rounded max-w-xs">Hubo un error al generar la imagen: ${data.error || 'Intenta de nuevo.'}</p>`;
        }
    } catch (error) {
        console.error('Error al llamar a la API de DeepAI:', error);
        imageContainer.innerHTML = `<p class="text-red-600 bg-stone-800 inline-block flex justify-center px-2 py-1 rounded max-w-xs">Error en la conexión. Por favor, intenta más tarde.</p>`;
    }
});
