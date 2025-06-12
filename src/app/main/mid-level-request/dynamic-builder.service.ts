import { Injectable } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { DynamicModle } from './dynamic-model';

@Injectable({
  providedIn: 'root'
})
export class DynamicBuilderService {

  constructor() { }

  toFormGroup(model: DynamicModle<any>[]) {

    let group: any = {};
    model.forEach(m => {
      group[m.ControlId] = m.required ? new FormControl(m.value || '', Validators.required)
        : new FormControl(m.value || '');
    });

    return new FormGroup(group);
  }
}
