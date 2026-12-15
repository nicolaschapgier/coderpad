import { ComponentFixture, TestBed } from '@angular/core/testing';
import { InputOutputComponent, PreviewModule } from './input-output-component';

describe('InputOutputComponent', () => {
    let fixture: ComponentFixture<InputOutputComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [PreviewModule],
        }).compileComponents();

        fixture = TestBed.createComponent(InputOutputComponent);
        fixture.componentRef.setInput('label', 'Confirmer');
        fixture.detectChanges();
    });

    it('should display the input label', () => {
        const button: HTMLButtonElement = fixture.nativeElement.querySelector('button');

        expect(button.textContent).toContain('Confirmer');
    });

    it('should emit the input label when clicked', () => {
        let emittedValue = '';
        fixture.componentInstance.action.subscribe((value) => {
            emittedValue = value;
        });

        const button: HTMLButtonElement = fixture.nativeElement.querySelector('button');
        button.click();

        expect(emittedValue).toBe('Confirmer');
    });
});
