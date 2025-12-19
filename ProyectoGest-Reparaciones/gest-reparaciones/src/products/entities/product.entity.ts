export class Product {
  public id: number;
  public name: string;
  public sku: string;         // Código único
  public purchasePrice: number; // Costo
  public salePrice: number;     // Precio venta
  public stock: number;
  public minStockLevel: number;
}