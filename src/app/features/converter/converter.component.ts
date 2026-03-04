import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { TemperatureService } from '../../core/temperature.service';

type ConversionResult = {
  input: number;
  from: string;
  output: number;
  to: string;
};

@Component({
  selector: 'app-converter',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './converter.component.html',
  styleUrl: './converter.component.scss'
})
export class ConverterComponent {
  result: ConversionResult | null = null;
  readonly form;

  constructor(
    private readonly formBuilder: FormBuilder,
    private readonly temperatureService: TemperatureService
  ) {
    this.form = this.formBuilder.group({
      value: [null as string | null, [Validators.required, Validators.pattern(/^[-+]?\d*(?:\.|,)?\d+$/)]],
      from: [null as string | null, Validators.required],
      to: [null as string | null, Validators.required]
    });
  }

  get units() {
    return [...this.temperatureService.units];
  }

  get valueControl() {
    return this.form.controls.value;
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const rawValue = this.form.controls.value.value ?? '';
    const from = this.form.controls.from.value;
    const to = this.form.controls.to.value;

    if (!from || !to) {
      return;
    }

    const normalizedValue = Number.parseFloat(rawValue.replace(',', '.'));
    const output = this.temperatureService.convert(normalizedValue, from, to);

    this.result = {
      input: normalizedValue,
      from,
      output,
      to
    };
  }

  clearResult(): void {
    this.result = null;
  }
}
