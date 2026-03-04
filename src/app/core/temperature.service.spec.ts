import { TestBed } from '@angular/core/testing';

import { TemperatureService } from './temperature.service';

describe('TemperatureService', () => {
  let service: TemperatureService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TemperatureService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('converts Celsius to Fahrenheit', () => {
    expect(service.convert(0, 'Celsius', 'Fahrenheit')).toBe(32);
    expect(service.convert(100, 'Celsius', 'Fahrenheit')).toBe(212);
  });

  it('converts Fahrenheit to Celsius', () => {
    expect(service.convert(32, 'Fahrenheit', 'Celsius')).toBe(0);
  });

  it('converts Kelvin to Celsius', () => {
    expect(service.convert(273.15, 'Kelvin', 'Celsius')).toBe(0);
  });

  it('rounds output to two decimals', () => {
    expect(service.convert(1, 'Celsius', 'Fahrenheit')).toBe(33.8);
    expect(service.convert(0.33, 'Celsius', 'Kelvin')).toBe(273.48);
  });
});
