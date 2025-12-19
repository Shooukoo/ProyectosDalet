export class Invoice {
  public id: number;
  public totalAmount: number;
  public paymentMethod: string; // 'CASH', 'CARD'
  public discount: number;
  public repairId: number;      // Relación con la reparación
  public issuedAt: string;      // Fecha de emisión
}