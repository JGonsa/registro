/* Lo único que hay que rellenar. Estos valores son públicos.
   Nunca pongas aquí la clave "secret" ni "service_role". */
const CONFIG = {
  supabaseUrl: 'https://kwmixfizocasjxfvggyd.supabase.co',
  supabaseClave: 'sb_publishable_MG4FubxU8V1ILVDsKx9wZA_6MY0-5kd',            // la clave "publishable", empieza por sb_publishable_
  responsable: 'Julian Francisco Gonzalez Sanchez',              // nombre del titular, sale en el aviso de privacidad
  contacto: 'fragope56@gmail.com',                 // correo de contacto para el aviso de privacidad
  casas: {                             // nombre: lo ve el huésped. ses: como sale en SES.HOSPEDAJES
    patio:   { nombre: 'Casita Patio Andaluz Rota', ses: 'Casita con Patio Andaluz', guia: 'https://jgonsa.github.io/guia-calvario/', entrada: '15:00', salida: '12:00' },
    sevilla: { nombre: 'Apartamento Rota a 50m del mar', ses: 'Apartamento Sevilla', guia: 'https://jgonsa.github.io/guia-apartamento/', entrada: '15:00', salida: '12:00' }
  },
  maxPersonas: 10,                     // máximo 10, el límite está también en la base de datos
  diasBorrado: 7                       // solo es el texto, el plazo real está en supabase.sql
};
