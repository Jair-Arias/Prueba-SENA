import fs from 'fs';

// Leer datos de colaboradores
const colaboradores = JSON.parse(fs.readFileSync('./parte_1_email_automation/colaboradores.json', 'utf8'));

// Función simulada para enviar correo
function enviarCorreo(destinatario, asunto, cuerpo) {
  console.log('ENVIANDO CORREO...');
  console.log(`Para: ${destinatario}`);
  console.log(`Asunto: ${asunto}`);
  console.log(`Cuerpo: ${cuerpo}`);
  console.log('─'.repeat(50));
}

// Obtener fecha actual en formato YYYY-MM-DD
const hoy = new Date().toISOString().split('T')[0];

console.log('REVISANDO CORREOS PARA HOY:', hoy);

let correosEnviados = 0;

colaboradores.forEach(colab => {
  console.log(`\nRevisando: ${colab.nombre_completo}`);
  console.log(`- Fecha ingreso: ${colab.fecha_ingreso}`);
  console.log(`- Fecha nacimiento: ${colab.fecha_nacimiento}`);
  
  // Correo de bienvenida
  if (colab.fecha_ingreso === hoy) {
    const mensaje = `
¡Bienvenid@ a nuestra empresa ${colab.nombre_completo}!

Estamos muy contentos de tenerte con nosotros como ${colab.cargo} en el área de ${colab.area}.

Tu jornada inicia hoy ${colab.fecha_ingreso}. Por favor contacta a tu líder para la inducción.

Saludos,
Equipo de Talento Humano
    `;
    enviarCorreo(colab.correo, '¡Bienvenid@ a la Empresa!', mensaje);
    correosEnviados++;
  }

  // Correo de cumpleaños (solo compara mes y día)
  if (colab.fecha_nacimiento.slice(5) === hoy.slice(5)) {
    const mensaje = `
¡Feliz cumpleaños ${colab.nombre_completo}! 

Que tengas un día maravilloso lleno de alegría y bendiciones.

Te esperamos en la sala de juntas para celebrar contigo.

Un abrazo,
Tu equipo de trabajo
    `;
    enviarCorreo(colab.correo, '¡Feliz Cumpleaños!', mensaje);
    correosEnviados++;
  }
});

if (correosEnviados === 0) {
  console.log('\nNo hay correos programados para hoy');
} else {
  console.log(`\nRevisión completada. Se enviaron ${correosEnviados} correos`);
}