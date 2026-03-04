import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConverterComponent } from './converter.component';

describe('ConverterComponent', () => {
  let component: ConverterComponent;
  let fixture: ComponentFixture<ConverterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConverterComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConverterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should keep submit disabled with invalid form', () => {
    expect(component.form.invalid).toBeTrue();
  });

  it('should convert from Celsius to Fahrenheit', () => {
    component.form.setValue({
      value: '100',
      from: 'Celsius',
      to: 'Fahrenheit'
    });

    component.onSubmit();

    expect(component.result).toEqual({
      input: 100,
      from: 'Celsius',
      output: 212,
      to: 'Fahrenheit'
    });
  });
});
