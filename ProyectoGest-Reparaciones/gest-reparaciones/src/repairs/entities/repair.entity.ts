export class Repair {
  public id: number;
  public status: string;             // 'RECEIVED', 'IN_PROGRESS', 'READY', 'DELIVERED'
  public priority: string;           // 'NORMAL', 'URGENT'
  public problemDescription: string; // Falla reportada
  public diagnosis: string;          // Informe técnico
  public privateNotes: string;       // Notas internas
  public deviceId: number;           // Qué dispositivo es
  public technicianId: number;       // Quién lo repara (User ID)
  public createdAt: string;          // Fecha de ingreso
}