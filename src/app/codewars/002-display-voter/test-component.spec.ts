import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { DisplayComponent, PreviewModule, VoterComponent } from './display-component';

type DisplayUnderTest = DisplayComponent & { voterTestComponent: VoterComponent };

describe('DisplayComponent', () => {
    let fixture: ComponentFixture<DisplayComponent>;
    let component: DisplayUnderTest;
    const getElementById = (selector: string): HTMLElement =>
        fixture.nativeElement.querySelector(selector);

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [PreviewModule],
        }).compileComponents();

        fixture = TestBed.createComponent(DisplayComponent);
        component = fixture.componentInstance as DisplayUnderTest;
        fixture.detectChanges();
        component.voterTestComponent = fixture.debugElement
            .query(By.directive(VoterComponent))
            ?.componentInstance;
    });

    it('should compile', () => {
        expect(component).toBeTruthy();
    });

    it('should pass through inputs', () => {
        component.question = 'Do you agree?';
        component.yesAnswer = 'Yes';
        component.noAnswer = 'No';
        fixture.detectChanges();
        expect(component.voterTestComponent.question).toEqual('Do you agree?');
        expect(component.voterTestComponent.yesAnswer).toEqual('Yes');
        expect(component.voterTestComponent.noAnswer).toEqual('No');
    });

    it('should handle outputs', () => {
        component.voterTestComponent.vote(true);
        fixture.detectChanges();
        expect(getElementById('#lastVote').textContent).toEqual('Yes');
    });
});