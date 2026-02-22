export class DateUtils {
  static formatDate(date: string | number | Date): string {
    return new Date(date).toLocaleString('ru-RU');
  }
}