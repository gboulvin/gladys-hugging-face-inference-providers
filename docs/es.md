# Hugging Face Inference

Use miles de modelos abiertos de Hugging Face Inference Providers como asistente de IA de Gladys.

## Instalación

En Gladys, abra **Integraciones** y luego la tienda de integraciones externas. Busque **Hugging Face Inference** y pulse **Instalar**. Espere a que arranque el contenedor.

## Configuración

1. Cree un token de acceso en [huggingface.co/settings/tokens](https://huggingface.co/settings/tokens) con permiso para llamar a Inference Providers.
2. Abra la pestaña **Configuración** de la integración y pegue el token.
3. Elija el **modelo** (un modelo de chat; para controlar dispositivos hacen falta llamadas a herramientas). Opcionalmente, un **modelo rápido** más pequeño para encaminar cada solicitud, la **selección de proveedor** (el más rápido, el más barato o sus preferencias de Hugging Face) y la **temperatura**.
4. Guarde y seleccione esta integración en los ajustes de IA de Gladys.

## Uso

Una vez seleccionada, todas las solicitudes de IA de Gladys (chat, enrutado de intenciones, acción de escena `ai.ask`, resumen semanal) las responde su modelo de Hugging Face. Si Hugging Face no responde, Gladys se lo indica en lugar de recurrir a otro proveedor.

## Privacidad

La integración usa la nube: los mensajes del chat, el historial y los estados de sus dispositivos devueltos como resultados de herramientas se envían a Hugging Face y al proveedor de inferencia del modelo. La facturación depende de su cuenta de Hugging Face.

## Ayuda

¿Una pregunta o un problema? Pregunte en el [foro de la comunidad Gladys](https://community.gladysassistant.com) o abra un issue en el [repositorio de GitHub](https://github.com/gboulvin/gladys-hugging-face-inference-providers/issues).
