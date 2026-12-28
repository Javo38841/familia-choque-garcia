/**
 * Datos de la celebración: los usan la página y el set para imprimir.
 * Después de cambiarlos hay que rehacer el PDF con `npm run pdf`.
 */
export type Icono = 'copas' | 'torta' | 'musica';

export interface Fecha { dia: number; mes: number; anio: number; hora: string }

/** null = por confirmar: las tarjetas salen con el espacio en blanco. Ej.: { dia: 15, mes: 5, anio: 2027, hora: '21:00' } */
const fecha: Fecha | null = null as Fecha | null;

export const celebracion = {
  /** true = faltan datos: cada hoja del PDF sale con el aviso "MUESTRA". Pasar a false cuando esté completo. */
  muestra: true,
  nombre: 'Yoan',
  apellidos: 'Choque García',
  titulo: 'Mis 18 Años',
  iniciales: ['Y', '18'],
  padres: ['Brunilda García', 'Freddy Choque'],
  fecha,
  salon: 'Nombre del salón',
  direccion: 'Dirección por confirmar',
  ciudad: 'Ciudad, Chile',
  frase: 'Hay momentos en la vida que son especiales por sí solos, pero compartirlos con quienes queremos los hace inolvidables.',
  mensaje: 'Con la bendición de Dios y de mis padres, tengo el honor de invitarlos a celebrar mis 18 años.',
  recepcion: 'Los invitamos a compartir momentos especiales en el salón:',
  programa: [
    { icono: 'copas', texto: 'Recepción' },
    { icono: 'torta', texto: 'Torta y brindis' },
    { icono: 'musica', texto: 'Fiesta' },
  ] as { icono: Icono; texto: string }[],
  padrinos: [
    { de: 'Torta', nombres: ['Sr. Nombre Apellido', 'Sra. Nombre Apellido'] },
    { de: 'Brindis', nombres: ['Sr. Nombre Apellido', 'Sra. Nombre Apellido'] },
    { de: 'Música', nombres: ['Sr. Nombre Apellido', 'Sra. Nombre Apellido'] },
    { de: 'Recuerdos', nombres: ['Sr. Nombre Apellido', 'Sra. Nombre Apellido'] },
  ],
};

export const MESES = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
export const DIAS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
