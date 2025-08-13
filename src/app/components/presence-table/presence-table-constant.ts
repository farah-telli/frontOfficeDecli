  export const  HEADER_TO_FIELD_MAP: { [key: string]: string } = {
    'Child Name': 'presence.child.firstName',
    'Parent Name': 'presence.child.parent.firstName',
    'Module': 'presence.moduleSession.module.title',
    'Status': 'presence.status',
    'Location': 'presence.moduleSession.module.coBuildSpace.address',
    'Entry Time': 'presence.moduleSession.startTime',
    'Exit Time': 'presence.moduleSession.endTime',
    'supplementary information': 'supplementaryInfo',
    'report': 'disciplineReport',
    'Pickup Person': 'exitNotes',
    'ID Verified': 'idVerified'
  };

export const SORT_DIRECTION:  'ASC' | 'DESC' = 'ASC';