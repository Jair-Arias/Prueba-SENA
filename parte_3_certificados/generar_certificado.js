import fs from 'fs';

// Datos de ejemplo (en una app real vendrían de una base de datos)
const colaboradores = [
  {
    id: 1,
    nombre_completo: "Jair Arias",
    tipo_documento: "Cédula de Ciudadanía",
    numero_documento: "1069731987",
    cargo: "Desarrollador Frontend",
    fecha_ingreso: "2022-03-15",
    tipo_contrato: "Término indefinido",
    area: "TI",
    salario: 3500000
  },
  {
    id: 2,
    nombre_completo: "Natalia Cueca",
    tipo_documento: "Cédula de Ciudadanía",
    numero_documento: "987654321",
    cargo: "Analista de RH",
    fecha_ingreso: "2021-08-10",
    tipo_contrato: "Término fijo",
    area: "Talento Humano",
    salario: 2800000
  }
];

function generarCertificado(colaborador) {
  // Leer plantilla
  let plantilla = fs.readFileSync('./parte_3_certificados/certificado_template.html', 'utf8');
  
  // Reemplazar variables en la plantilla
  const fechaActual = new Date().toLocaleDateString('es-ES');
  
  plantilla = plantilla
    .replace('{{nombre_completo}}', colaborador.nombre_completo)
    .replace('{{tipo_documento}}', colaborador.tipo_documento)
    .replace('{{numero_documento}}', colaborador.numero_documento)
    .replace('{{cargo}}', colaborador.cargo)
    .replace('{{fecha_ingreso}}', colaborador.fecha_ingreso)
    .replace('{{tipo_contrato}}', colaborador.tipo_contrato)
    .replace('{{area}}', colaborador.area)
    .replace('{{fecha_actual}}', fechaActual);
  
  // Guardar certificado generado
  const nombreArchivo = `certificado-${colaborador.numero_documento}.html`;
  fs.writeFileSync(`./parte_3_certificados/${nombreArchivo}`, plantilla);
  
  console.log(`Certificado generado: ${nombreArchivo}`);
  return nombreArchivo;
}

// Función para buscar colaborador por documento
function buscarPorDocumento(numeroDocumento) {
  return colaboradores.find(colab => colab.numero_documento === numeroDocumento);
}

// Ejemplo de uso
console.log('GENERADOR DE CERTIFICADOS LABORALES\n');

const documentoBuscado = '1069731987'; // En una app real esto vendría como parámetro
const colaborador = buscarPorDocumento(documentoBuscado);

if (colaborador) {
  const archivoGenerado = generarCertificado(colaborador);
  console.log(`Certificado para: ${colaborador.nombre_completo}`);
  console.log(`Archivo: ${archivoGenerado}`);
} else {
  console.log('Colaborador no encontrado');
}

// Explicación de automatización
console.log('\nEXPLICACIÓN DE AUTOMATIZACIÓN:');
console.log('1. El sistema recibe un número de documento');
console.log('2. Busca en la base de datos la información del colaborador');
console.log('3. Carga una plantilla HTML predefinida');
console.log('4. Reemplaza las variables con los datos reales');
console.log('5. Guarda el certificado como archivo HTML/PDF');
console.log('6. Opcional: envía el certificado por correo automáticamente');