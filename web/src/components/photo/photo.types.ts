export interface PhotoSource {
  type: string;
  srcSet: string;
}

// Foto ya lista para <Photo>: respaldo, fuentes por formato y una miniatura borrosa para mientras carga.
export interface ResolvedPhoto {
  src: string;
  sources: PhotoSource[];
  preview: string | null;
}

// Lo que devuelve vite-imagetools con «as=picture».
export interface PhotoPicture {
  sources: Record<string, string>;
  img: { src: string; w: number; h: number };
}
