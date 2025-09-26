// src/types/index.ts

// --- Tipos de Backend (Mapeo de ENUMS) ---
export type RolUsuario = 'estudiante' | 'docente' | 'administrador';
export type EstadoAnalisis = 'pendiente' | 'en_proceso' | 'completado' | 'error';
export type TipoFuente = 'web' | 'publicacion_academica' | 'repositorio_interno';

// --- Interfaces de Datos ---

export interface IUsuario {
    usuario_id: number;
    nombre_completo: string;
    correo_electronico: string;
    rol: RolUsuario;
    fecha_creacion: string; // La fecha se maneja como string
}

export interface IDocumento {
    documento_id: number;
    usuario_id: number;
    nombre_archivo: string;
    tipo_archivo: string;
    ruta_almacenamiento: string;
    estado: EstadoAnalisis;
    fecha_subida: string;
}

export interface IReporte {
    reporte_id: number;
    analisis_id: number;
    porcentaje_similitud_total: number;
    resumen_ejecutivo: string;
    fecha_generacion: string;
    // La propiedad 'coincidencias' vendrá de un JOIN en el backend,
    // por lo que la definimos como un array de coincidencias detalladas.
    coincidencias: ICoincidenciaDetalle[]; 
}

export interface ICoincidenciaDetalle {
    fragmento_original: string;
    similitud: number;
    fuente_url: string;
    fuente_titulo: string | null;
}