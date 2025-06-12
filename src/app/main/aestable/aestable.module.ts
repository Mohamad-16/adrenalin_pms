import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatExpansionModule } from '@angular/material/expansion';
import { AesControlLibraryModule } from '@adrenalinesystems/aesmaxcontrols';
import { FormsModule } from '@angular/forms';
import { MatTooltipModule } from '@angular/material/tooltip';
import { AestableComponent } from './aestable.component';

@NgModule({
  declarations: [
    AestableComponent
  ],
  imports: [
    CommonModule,
    MatTableModule,
    MatIconModule,
    MatButtonModule,
    MatExpansionModule,
    AesControlLibraryModule,
    FormsModule,
    MatTooltipModule
  ],
  exports: [
    AestableComponent
  ]
})
export class AestableModule { } 