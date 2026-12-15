import { Component, NgModule, Input } from '@angular/core';
import { CommonModule } from '@angular/common';


@Component({
  selector:'test-component',
  standalone: false,
  template: `
    <div id="noData" *ngIf="inputData.length === 0">No data</div>
    <div *ngIf="inputData.length > 1">
      <div id="dataList" *ngFor="let input of inputData ">
        <div [ngStyle]="{'color': input.length % 2 ? 'red' : 'green'} ">{{input}}</div>
      </div>
    </div>
  `
})
export class TestComponent {
  constructor() {
  }
  @Input() inputData: string[] = [];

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