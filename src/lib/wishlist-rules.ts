export function validateVisitorName(value: string): string | null {
 const name=value.trim();
 return name.length >= 1 && name.length <= 50 ? null : 'Informe seu primeiro nome (até 50 caracteres)';
}
export function canReserve(status: string): boolean { return status === 'available'; }
