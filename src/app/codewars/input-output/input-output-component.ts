import { Component, input, NgModule, output } from '@angular/core';

@Component({
    selector: 'input-output-component',
    standalone: false,
    template: `<button></button>`,
})
export class InputOutputComponent {
    public label = input.required<string>();
    public action = output<string>();
}

@Component({
    standalone: false,
    template: `
        <input-output-component
            [label]="'Valider'"
            (action)="lastAction = $event"
        ></input-output-component>
        <div id="lastAction">{{ lastAction }}</div>
    `,
})
// PreviewComponent: ne pas toucher pour réaliser le kata.
export class PreviewComponent {
    public lastAction = '';
}

@NgModule({
    declarations: [PreviewComponent, InputOutputComponent],
    exports: [InputOutputComponent],
})
export class PreviewModule {}
