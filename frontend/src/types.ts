export type RolUsuario = 'ADMIN_CMDS' | 'COORDINADOR_PIE' | 'ESPECIALISTA' | 'DOCENTE_AULA' | 'DIRECCION';

export type EspecialidadPIE =
  | 'EDUCADOR_DIFERENCIAL'
  | 'PSICOPEDAGOGO'
  | 'PSICOLOGO'
  | 'FONOAUDIOLOGO'
  | 'TERAPEUTA_OCUPACIONAL'
  | 'KINESIOLOGO'
  | 'TRABAJADOR_SOCIAL'
  | 'DOCENTE_AULA_REGULAR'
  | 'COORDINACION_PIE'
  | 'GESTION_DIRECTIVA';

export type EstadoBloque = 'PENDIENTE' | 'BORRADOR' | 'COMPLETADO' | 'REVISADO';

export interface EstablecimientoSimple {
  id: number;
  codigo: string;
  nombre: string;
  tipo?: string;
  esCoordinador?: boolean;
}

export interface UsuarioAuth {
  id: number;
  rut: string;
  nombreIdentidad: string;
  nombreSocial?: string | null;
  email?: string | null;
  telefono?: string | null;
  rol: RolUsuario;
  especialidad: EspecialidadPIE;
  profesionTitulo?: string | null;
  numeroRegistroMineduc?: string | null;
  accesoTodosEstablecimientos?: boolean;
  mustChangePassword?: boolean;
  firmaImagenArchivo?: string | null;
  establecimientos: EstablecimientoSimple[];
}

export interface DiagnosticoD170 {
  codigo: string;
  tipoNee: 'NEET' | 'NEEP';
  nombreCorto: string;
  nombreOficialSinSiglas: string;
  normativa: string;
  especialidadesClave: EspecialidadPIE[];
}

export interface TextoPredefinido {
  id: string;
  titulo: string;
  diagnosticos?: string[];
  texto: string;
}

export interface CatalogosPie {
  establecimientos: EstablecimientoSimple[];
  diagnosticos: DiagnosticoD170[];
  escalaPautaDocente: { codigo: string; label: string; descripcion: string }[];
  pautaPedagogica: { id: string; texto: string }[];
  pautaSocial: { id: string; texto: string }[];
  checklistItems: { key: string; label: string; obligatorio: boolean }[];
  instrumentosSugeridos: string[];
  textosPredefinidos?: Record<string, TextoPredefinido[]>;
}

export interface FuFieldDef {
  key: string;
  label: string;
  type: 'textarea' | 'text' | 'select' | 'date' | 'checkbox_group';
  placeholder?: string;
  options?: string[];
  required?: boolean;
}

export interface FuSectionDef {
  id: string;
  titulo: string;
  descripcion: string;
  especialidadesSugeridas: EspecialidadPIE[];
  campos: FuFieldDef[];
}

export const LABEL_ESPECIALIDAD: Record<string, string> = {
  EDUCADOR_DIFERENCIAL: 'Educador/a Diferencial',
  PSICOPEDAGOGO: 'Psicopedagogo/a',
  PSICOLOGO: 'Psicólogo/a',
  FONOAUDIOLOGO: 'Fonoaudiólogo/a',
  TERAPEUTA_OCUPACIONAL: 'Terapeuta Ocupacional',
  KINESIOLOGO: 'Kinesiólogo/a',
  TRABAJADOR_SOCIAL: 'Trabajador/a Social',
  DOCENTE_AULA_REGULAR: 'Docente Aula Regular',
  COORDINACION_PIE: 'Coordinación PIE',
  GESTION_DIRECTIVA: 'Gestión Directiva',
};

export const LABEL_ROL: Record<string, string> = {
  ADMIN_CMDS: 'Administrador Comunal PIE',
  COORDINADOR_PIE: 'Coordinador/a PIE',
  ESPECIALISTA: 'Especialista PIE',
  DOCENTE_AULA: 'Docente de Aula Regular',
  DIRECCION: 'Dirección / UTP',
};
