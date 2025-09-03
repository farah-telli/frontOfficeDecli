
import { Operator } from "../../models/generic-filter-request";

export interface MapOption<T = string> { value: T; label: string; }

export const filterableFields: MapOption[] = [
  { value: 'presence.pupilName', label: 'Pupil Name' },
  { value: 'presence.parentName', label: 'Parent Name' },
  { value: 'presence.status', label: 'Status' },
  { value: 'presence.reservationDate', label: 'Reservation Date' },
  { value: 'presence.session.moduleName', label: 'Module Name' },
  { value: 'presence.site.name', label: 'Site Name' }
];

export const operators: MapOption<Operator>[] = [
  { value: 'eq', label: 'Equals' },
  { value: 'ne', label: 'Not Equals' },
  { value: 'like', label: 'Like' },
  { value: 'gt', label: 'Greater Than' },
  { value: 'lt', label: 'Less Than' },
  { value: 'gte', label: 'Greater Than or Equal' },
  { value: 'lte', label: 'Less Than or Equal' },
  { value: 'in', label: 'In' },
  { value: 'nin', label: 'Not In' },
  { value: 'null', label: 'Is Null' },
  { value: 'notnull', label: 'Is Not Null' },
  { value: 'between', label: 'Between' }
];