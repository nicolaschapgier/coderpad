import { Component, input, NgModule, output } from '@angular/core';

@Component({
    selector: 'inventory-component',
    standalone: false,
    template: `
        <button></button>
    `,
})
export class InventoryComponent {
    public inventory = input.required<number[]>();
    public product = output<number>();
}

@Component({
    standalone: false,
    template: `
        <inventory-component
            [inventory]="[12, 12, 12, 7, 7, 3, 3, 3, 3, 20, 20]"
            (product)="result = $event"
        ></inventory-component>
        <div id="result">{{ result }}</div>
    `,
})
// PreviewComponent: ne pas toucher pour réaliser le kata.
export class PreviewComponent {
    public result: number | undefined;
}

@NgModule({
    declarations: [PreviewComponent, InventoryComponent],
    exports: [InventoryComponent],
})
export class PreviewModule {}
