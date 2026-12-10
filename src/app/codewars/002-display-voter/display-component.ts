import { Component, Input, NgModule, Output, EventEmitter } from '@angular/core';

@Component({
    selector: 'display-component',
    standalone: false,
    template: `
    `,
})
export class DisplayComponent {
    public question = 'Too easy?';
    public yesAnswer = 'Yes';
    public noAnswer = 'No';
}

// VoterComponent: do not change
@Component({
    selector: 'voter-component',
    standalone: false,
    template: `
        {{ question }}
        <button (click)="vote(true)">{{ yesAnswer }}</button>
        <button (click)="vote(false)">{{ noAnswer }}</button>
    `,
})
export class VoterComponent {
    @Input()
    public question!: string;

    @Input()
    public yesAnswer!: string;

    @Input()
    public noAnswer!: string;

    @Output()
    public output = new EventEmitter<boolean>();

    public vote(vote: boolean): void {
        this.output.emit(vote);
    }
}

// #region Preview
@Component({
    standalone: false,
    template: `<display-component></display-component>`,
})
export class PreviewComponent {}
// #endregion Preview

// #region Module declaration
@NgModule({
    declarations: [PreviewComponent, DisplayComponent, VoterComponent],
    exports: [DisplayComponent, VoterComponent],
})
export class PreviewModule {}
// #endregion Module declaration