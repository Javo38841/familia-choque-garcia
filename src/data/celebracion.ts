/**
 * Datos de la celebración: los usan la página y el set para imprimir.
 * Después de cambiarlos hay que rehacer el PDF con `npm run pdf`.
 */
export type Icono = 'copas' | 'torta' | 'musica';

export interface Evento { dia: number; hora: string; nombre: string }

export const celebracion = {
  /** true = faltan datos: cada hoja del PDF sale con el aviso "MUESTRA". Pasar a false cuando esté completo. */
  muestra: false,
  nombre: 'Yoan',
  apellidos: 'Choque García',
  titulo: 'Mis 18 Años y Graduación',
  iniciales: ['Y', '18'],
  padres: ['Freddy Choque Chambe', 'Brunilda García Choque'],
  /** Mensaje de los padres en la portada de la página; debajo van sus nombres. */
  dedicatoria: 'Querido hijo: que Dios bendiga y guíe cada uno de tus pasos, que nunca te falten la salud y la alegría, y que cumplas todos tus sueños. Estamos muy orgullosos de ti. Con todo nuestro amor, tus padres,',
  /** Los días de la celebración caen todos en este mes; el calendario los marca con un círculo. */
  mes: 1,
  anio: 2027,
  eventos: [
    { dia: 15, hora: '08:00', nombre: 'Tradición Vilancha' },
    { dia: 16, hora: '17:00', nombre: 'Celebración 18 Años y Graduación' },
  ] as Evento[],
  salon: 'Paraíso',
  direccion: 'Coquimbo 4324, sector Santa Rosa',
  ciudad: 'Alto Hospicio, Chile',
  frase: 'Hay momentos en la vida que son especiales por sí solos, pero compartirlos con quienes queremos los hace inolvidables.',
  mensaje: 'Con la bendición de Dios, de mis padres y mis padrinos, tengo el honor de invitarlos a celebrar mis 18 años y mi graduación.',
  recepcion: 'Los invitamos a compartir momentos especiales en el salón:',
  programa: [
    { icono: 'copas', texto: 'Recepción' },
    { icono: 'torta', texto: 'Torta y brindis' },
    { icono: 'musica', texto: 'Fiesta' },
  ] as { icono: Icono; texto: string }[],
  padrinos: [
    { titulo: 'Padrinos de 18 Años', nombres: ['Sr. Freddy Choque Choque', 'Sra. Yanet Mamani Castro'] },
    { titulo: 'Padrinos de Graduación', nombres: ['Sr. Jaime Apala Vilca', 'Sra. Yohana Lutino Quispe'] },
    { titulo: 'Padrinos de Torta', nombres: ['Sr. César García Mamani', 'Sra. Marta Mamani Castro'] },
  ],
};

export const MESES = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
export const DIAS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
