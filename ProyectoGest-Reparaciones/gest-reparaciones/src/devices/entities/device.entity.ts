export class Device {
  public id: number;
  public brand: string;       // Ej: Samsung
  public model: string;       // Ej: S22 Ultra
  public serialNumber: string; // IMEI o Serie
  public passcode: string;    // Contraseña de desbloqueo
  public condition: string;   // Estado cosmético
  public clientId: number;    // Relación con Cliente
}