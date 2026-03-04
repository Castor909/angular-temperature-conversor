import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TemperatureService {
  readonly units = ['Celsius', 'Fahrenheit', 'Kelvin'] as const;

  convert(value: number, from: string, to: string): number {
    const kelvinValue = this.toKelvin(value, from);
    const convertedValue = this.fromKelvin(kelvinValue, to);

    return Math.round(convertedValue * 100) / 100;
  }

  private toKelvin(value: number, from: string): number {
    switch (from) {
      case 'Celsius':
        return value + 273.15;
      case 'Fahrenheit':
        return ((value - 32) * 5) / 9 + 273.15;
      case 'Kelvin':
        return value;
      default:
        throw new Error(`Unsupported source unit: ${from}`);
    }
  }

  private fromKelvin(value: number, to: string): number {
    switch (to) {
      case 'Celsius':
        return value - 273.15;
      case 'Fahrenheit':
        return ((value - 273.15) * 9) / 5 + 32;
      case 'Kelvin':
        return value;
      default:
        throw new Error(`Unsupported target unit: ${to}`);
    }
  }
}
