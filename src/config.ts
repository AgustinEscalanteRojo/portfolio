// Todos tus datos personales están aquí. Cambia lo que necesites y se actualiza en toda la web.
export const SITE = {
  name: 'Agustín Escalante',
  fullName: 'Agustín Escalante Rojo',
  role: 'Desarrollador web',
  location: 'Sevilla, España',
  description:
    'Portfolio de Agustín Escalante, desarrollador web en Sevilla. Proyectos con Astro, React, TypeScript, WordPress y PrestaShop.',

  // Escribe aquí tu email de contacto (aparece en la sección Contacto y en el pie)
  email: 'agustinescalanterojo@gmail.com',
  phone: '+34 658 92 06 36',
  // Número para WhatsApp: solo dígitos, con prefijo de país
  whatsapp: '34658920636',
  whatsappText: 'Hola Agustín, he visto tu portfolio y me gustaría hablar contigo.',

  github: 'https://github.com/AgustinEscalanteRojo',
  githubUser: 'AgustinEscalanteRojo',
  linkedin: 'https://www.linkedin.com/in/agustinescalanterojo',
  cv: '/cv-agustin-escalante.pdf',

  // ¿Buscas trabajo? Pon false para ocultar la etiqueta "Disponible".
  available: true,

  // Clave de Web3Forms (https://web3forms.com): escribe tu email allí y pega aquí la Access Key.
  // Mientras esté vacía, el formulario se envía por WhatsApp como alternativa.
  web3formsKey: '',
};

export const waLink = (text = SITE.whatsappText) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
