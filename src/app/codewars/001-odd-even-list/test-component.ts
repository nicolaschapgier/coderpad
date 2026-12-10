import { Component, NgModule, Input } from '@angular/core';
import { CommonModule } from '@angular/common';


@Component({
  selector:'test-component',
  standalone: false,
  template: `
  `
})
export class TestComponent {
  constructor() {
  }

}

/* ------------------------- REGION PREVIEW  ------------------------- */
@Component({
  standalone: false,
  template: `
    <test-component></test-component>
    <test-component [inputData]="['Odd','Even']"></test-component>
  `
})
export class PreviewComponent {

}
/* ------------------------- END REGION PREVIEW  ------------------------- */



// #region Module declaration - Do not Change
@NgModule({
  imports: [CommonModule],
  declarations: [PreviewComponent, TestComponent],
  exports: [TestComponent]
})
export class PreviewModule { }
// #endregion Module declaration