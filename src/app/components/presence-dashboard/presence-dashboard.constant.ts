const tomorrow = () => {
    const date = new Date();
    date.setDate(date.getDate() + 1);
    date.setHours(23, 59, 59, 999);
    const pad = (n: number) => n.toString().padStart(2, '0');
    const formatted = `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
    return formatted;
};
const today = () => {
    const date = new Date();
    date.setHours(0, 0, 0, 0);
    const pad = (n: number) => n.toString().padStart(2, '0');
    const formatted = `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
    return formatted;
};

export const PRESENCE_DASHBOARD_CONSTANTS = {
    startDate: today(),
    endDate: tomorrow(),
};

export const PAGE_SIZE=20;

export const TABLE_HEADERS_ENTRY=['Child Name', 'Parent Name', 'Module', 'Status', 'Location', 'Entry Time', 'supplementary information', 'report'];

export const TABLE_HEADERS_EXIT=['Child Name', 'Pickup Person', 'Module', 'Location', 'Exit Time', 'ID Verified'];