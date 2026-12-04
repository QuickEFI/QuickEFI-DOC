# Parches OCLP

OpenCore Legacy Patcher (OCLP) permite recuperar funciones en modelos antiguos o en hardware nuevo no compatible sobre versiones más recientes de macOS. QuickEFI se encarga de preparar los recursos y la configuración relacionados con OCLP; el parche en sí debe aplicarse ejecutando OCLP en macOS.

## Qué puede hacer la página

- Enumera las distintas ramas de OCLP y las versiones de KDK correspondientes;
- permite configurar un índice de OCLP propio;
- permite configurar un prefijo de aceleración de GitHub;
- muestra las notas de versión y los enlaces de descarga.

## Cuándo necesitas OCLP

- Cuando una iGPU Intel antigua pierde la aceleración por hardware en un sistema nuevo;
- cuando algunas tarjetas inalámbricas Broadcom/Intel necesitan un parche raíz para recuperar sus funciones;
- cuando un modelo antiguo necesita omitir la comprobación de modelo o recuperar el controlador de la GPU;
- cuando se usa la solución KDK de OCLP para gestionar funciones relacionadas con Metal.

Al elegir en el asistente de configuración un esquema de WiFi que requiere OCLP, se vinculan los controladores correspondientes, SIP, AMFI, los argumentos de arranque y los bloqueos del kernel. Estos ajustes solo preparan el terreno para el parche y no sustituyen a OCLP.

## Flujo recomendado

1. completa en QuickEFI la configuración de plataforma y de WiFi/GPU, y genera la EFI;
2. instala macOS y confirma que el sistema arranca;
3. descarga y ejecuta en macOS la versión correspondiente de OCLP;
4. instala el parche raíz siguiendo las indicaciones de OCLP;
5. tras reiniciar, comprueba la aceleración de la GPU, el WiFi, el Bluetooth y otras funciones.

::: warning Primero consigue que arranque y después aplica el parche
No apliques el parche de OCLP si no tienes una EFI que arranque. El parche modifica el volumen del sistema; si algo falla, necesitarás poder revertir o reinstalar.
:::

## Índice propio

En Preferencias → «Fuentes de recursos» puedes configurar la URL del índice de OCLP, con formato JSON (`schema = 1`):

```json
{
  "schema": 1,
  "tools": [
    {
      "name": "OpenCore-Legacy-Patcher",
      "version": "2.4.1",
      "download": "https://example.com/oclp.zip",
      "notes": "自建镜像"
    }
  ]
}
```

También se aceptan los arrays `oclp` / `items` y los campos `url` / `downloadUrl`. Las entradas se muestran junto con la lista de versiones de GitHub.

## Enlaces relacionados

- [OpenCore-Legacy-Patcher](https://github.com/dortania/OpenCore-Legacy-Patcher)
- [Documentación de OCLP](https://dortania.github.io/OpenCore-Legacy-Patcher/)
