



export * from './penalization';


export * from './reservation';


export * from './session-attendance';


export * from './parent-registration';


export interface OrganisateurFilters {
    searchTerm?: string;
    selectedCoBuildSpace?: string;
    selectedTitre?: string;
    startDate?: string;
    endDate?: string;
}

export interface TableColumn<T = any> {
    key: keyof T;
    label: string;
    sortable?: boolean;
    filterable?: boolean;
    width?: string;
    type?: 'text' | 'date' | 'number' | 'boolean' | 'status';
}

export interface TableAction<T = any> {
    label: string;
    icon?: string;
    action: (item: T) => void;
    condition?: (item: T) => boolean;
    color?: string;
}


export enum SessionStatus {
    RESERVED = 'Réservé',
    CANCELLED = 'Annulé',
    PRESENT = 'Présent',
    ABSENT = 'Absence',
    PENALIZED = 'Pénalisé'
}

export enum TimeSlotType {
    MORNING = '08-12',
    AFTERNOON = '13-16'
}


export type SortDirection = 'asc' | 'desc';

export interface SortConfig {
    field: string;
    direction: SortDirection;
}

export interface PaginationConfig {
    page: number;
    size: number;
    totalElements: number;
    totalPages: number;
}


export interface FilterOption {
    label: string;
    value: string | number;
    count?: number;
}

export interface FilterGroup {
    label: string;
    key: string;
    options: FilterOption[];
    multiple?: boolean;
    type?: 'select' | 'date' | 'text';
}


export interface OrganisateurApiResponse<T> {
    data: T[];
    pagination: PaginationConfig;
    filters: FilterGroup[];
    summary?: Record<string, number>;
}
