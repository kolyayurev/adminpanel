export function getTableReload(element) {
    const table = element.closest('[data-ap-datatable]');
    return window.adminTableReloads?.[table?.id];
}
