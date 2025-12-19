export class User {
  public id: number;
  public email: string;
  public password: string;
  public name: string;
  public role: string;      // 'ADMIN', 'TECHNICIAN', 'RECEPTIONIST'
  public isActive: boolean; // true = puede entrar al sistema, false = bloqueado
}