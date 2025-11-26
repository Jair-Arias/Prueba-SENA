# Automatización de Certificados Laborales con JavaScript

Este documento explica cómo automatizar la generación de certificados laborales utilizando **Node.js**, una plantilla HTML y un sistema que busca los datos del colaborador a partir de su número de documento.  
La solución es totalmente escalable y aplicable en un entorno real conectado a una base de datos.

---

## Objetivo de la automatización
A partir de una **cédula**, el sistema debe:

1. Buscar al colaborador en una base de datos (o arreglo temporal).
2. Cargar una plantilla HTML del certificado.
3. Reemplazar las variables dinámicas dentro de la plantilla.
4. Generar un archivo final en formato **HTML** o **PDF**.
5. (Opcional) Enviarlo automáticamente al correo institucional del colaborador.


