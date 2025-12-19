export class Prueba {
  public id: number;
  public patientName: string;
  public testType: string;
  public testDate: string;
  public result: 'POSITIVE' | 'NEGATIVE' | 'INCONCLUSIVE';
  public notes?: string;
}
