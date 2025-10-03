import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonComponent } from './button/button.component';
import { CardComponent } from './card/card.component';
import { ModalComponent } from './modal/modal.component';



@NgModule({
  declarations: [
    ButtonComponent,
    CardComponent,
    ModalComponent
  ],
  imports: [
    CommonModule
  ],
  exports: [ButtonComponent, CardComponent, ModalComponent]
})
export class SharedModule { }
