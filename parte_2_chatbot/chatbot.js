import readline from 'readline';

// Configurar interface para leer desde terminal
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Base de conocimiento del chatbot
const preguntasFrecuentes = {
  'horario': 'El horario laboral es de lunes a viernes de 8:00 a.m. a 5:00 p.m.',
  'nomina': 'Puedes ver tu desprendible de nómina en el portal del empleado: https://portal.empresa.com/nomina',
  'vacaciones': 'Para dudas sobre vacaciones, contacta a Talento Humano al correo: rrhh@empresa.com',
  'correo': 'El correo de Talento Humano es: rrhh@empresa.com',
  'certificado': 'Para solicitar certificado laboral, envía un correo a rrhh@empresa.com con tu número de documento',
  'prestamos': 'Los préstamos se solicitan mediante el portal del empleado en la sección "Servicios"',
  'uniforme': 'El uniforme se entrega los primeros 15 días de ingreso, consulta con tu líder inmediato'
};

function encontrarRespuesta(pregunta) {
  const preguntaLower = pregunta.toLowerCase();
  
  // Buscar coincidencias en las palabras clave
  for (const [clave, respuesta] of Object.entries(preguntasFrecuentes)) {
    if (preguntaLower.includes(clave)) {
      return respuesta;
    }
  }
  
  // Coincidencias adicionales
  if (preguntaLower.includes('talento humano') || preguntaLower.includes('rh')) {
    return preguntasFrecuentes.correo;
  }
  
  if (preguntaLower.includes('salario') || preguntaLower.includes('pago')) {
    return preguntasFrecuentes.nomina;
  }
  
  return null;
}

function iniciarChatbot() {
  console.log('\n🤖 CHATBOT DE TALENTO HUMANO');
  console.log('Preguntas frecuentes: horario, nómina, vacaciones, certificado, préstamos, uniforme');
  console.log('Escribe "salir" para terminar la conversación\n');
  
  function preguntar() {
    rl.question('👤 Tú: ', (input) => {
      if (input.toLowerCase() === 'salir') {
        console.log('🤖 ¡Hasta luego! Que tengas un buen día.');
        rl.close();
        return;
      }
      
      const respuesta = encontrarRespuesta(input);
      
      if (respuesta) {
        console.log(`🤖 Bot: ${respuesta}\n`);
      } else {
        console.log('🤖 Bot: Lo siento, no entendí tu pregunta. Puedes preguntar sobre: horario, nómina, vacaciones, certificado, préstamos o uniforme.\n');
      }
      
      preguntar(); // Continuar la conversación
    });
  }
  
  preguntar();
}

// Iniciar el chatbot
iniciarChatbot();