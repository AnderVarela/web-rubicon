// Tipos de contenido/web.json (formato versión 3). Ver contenido/web.schema.json.

export type FotoPath = string | null;

export interface Producto {
  id: string;
  nombre: string;
  nombreCompleto: string;
  familia?: string;
  descripcion: string | null;
  descripcionLarga: string | null;
  precio: number | null;
  unidad: string | null;
  etiqueta: string | null;
  // null = pendiente de confirmar: la ficha remite a la tienda.
  ingredientes: string | null;
  alergenos: Alergeno[] | null;
  foto: FotoPath;
  fotoFicha: FotoPath;
}

export interface Familia {
  id: string;
  nombre: string;
}

export interface Categoria {
  id: string;
  nombre: string;
  familias?: Familia[];
  productos: Producto[];
}

export interface Persona {
  id: string;
  nombre: string;
  puesto: string;
  descripcion: string;
  foto: FotoPath;
}

export interface Resena {
  autor: string;
  puntuacion: number;
  texto: string;
  publicadaEn: string;
}

export interface Resenas {
  valoracion: number | null;
  total: number;
  urlEscribir: string;
  urlTodas: string;
  lista: Resena[];
}

export interface Franja {
  abre: string;
  cierra: string;
}

export type DiaSemana = 'lunes' | 'martes' | 'miercoles' | 'jueves' | 'viernes' | 'sabado' | 'domingo';

export type Semana = Record<DiaSemana, Franja[]>;

export interface Excepcion {
  fecha: string;
  abierto: boolean;
  motivo: string;
  horario?: Franja[];
}

export interface Horario {
  zonaHoraria: string;
  semana: Semana;
  excepciones: Excepcion[];
}

export type Red = 'instagram' | 'facebook' | 'tiktok';

export interface Contacto {
  direccion: string;
  localidad: string;
  telefono: { texto: string; enlace: string };
  whatsapp: { enlace: string };
  email: string;
  redes: Partial<Record<Red, string>>;
  urlMapa: string;
  urlComoLlegar: string;
}

export interface Aviso {
  texto: string;
  hasta: string | null;
}

export type Alergeno =
  | 'Gluten'
  | 'Crustáceos'
  | 'Huevos'
  | 'Pescado'
  | 'Cacahuetes'
  | 'Soja'
  | 'Leche'
  | 'Frutos de cáscara'
  | 'Apio'
  | 'Mostaza'
  | 'Sésamo'
  | 'Sulfitos'
  | 'Altramuces'
  | 'Moluscos';

export interface Portada {
  linea: string;
  frases: string[];
  fotoTarjeta: FotoPath;
}

// Lo que se dibuja dentro del roscón.
export type CapaRoscon = 'nata' | 'crema' | 'trufa' | 'chocolate' | 'crema-tostada' | 'crema-chocolate';

// Cómo se dibuja visto desde arriba.
export type FormaRoscon = 'redondo' | 'alargado';

export interface TamanoRoscon {
  nombre: string;
  forma: FormaRoscon;
}

export interface RellenoRoscon {
  nombre: string;
  capas: CapaRoscon[];
}

export interface Roscones {
  visible: boolean;
  titulo: string;
  tituloDestacado: string;
  texto: string;
  textoTamanos: string;
  textoRellenos: string;
  textoReserva: string;
  notaReserva: string;
  nota: string;
  tamanos: TamanoRoscon[];
  rellenos: RellenoRoscon[];
}

export interface FotoInstagram {
  foto: FotoPath;
  descripcion: string;
}

export interface Contenido {
  version: 3;
  generadoEn: string;
  portada: Portada;
  aviso: Aviso | null;
  roscones: Roscones;
  catalogo: Categoria[];
  equipo: Persona[];
  resenas: Resenas;
  instagram: { fotos: FotoInstagram[] };
  horario: Horario;
  contacto: Contacto;
}
