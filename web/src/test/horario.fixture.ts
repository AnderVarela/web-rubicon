import type { Horario } from '@/content';

// Horario propio de los tests: el de web.json cambia con cada exportación.
// Martes a sábado de 8:00 a 14:30; festivo el 8 de diciembre, Nochebuena hasta las 13:00
// y cerrado en Navidad y Año Nuevo.
const MANANA = [{ abre: '08:00', cierra: '14:30' }];

export const HORARIO_DE_PRUEBA: Horario = {
  zonaHoraria: 'Europe/Madrid',
  semana: { lunes: [], martes: MANANA, miercoles: MANANA, jueves: MANANA, viernes: MANANA, sabado: MANANA, domingo: [] },
  excepciones: [
    { fecha: '2026-12-08', abierto: false, motivo: 'Inmaculada Concepción' },
    { fecha: '2026-12-24', abierto: true, horario: [{ abre: '08:00', cierra: '13:00' }], motivo: 'Nochebuena' },
    { fecha: '2026-12-25', abierto: false, motivo: 'Navidad' },
    { fecha: '2027-01-01', abierto: false, motivo: 'Año Nuevo' },
  ],
};
