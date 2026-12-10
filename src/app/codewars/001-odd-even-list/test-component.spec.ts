import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import {PreviewModule} from "./test-component";

@Component({
    imports: [PreviewModule],
    template: `<test-component [inputData]="data()"></test-component>`,
})
class TesterComponent {
    data = signal<string[]>([]);
    setInput(value: string[]) {
        this.data.set(value);
    }
}

describe('TestComponent', () => {
    let fixture: ComponentFixture<TesterComponent>;
    let testerComponent: TesterComponent;
    const getElementById = (selector: string): HTMLElement =>
        fixture.nativeElement.querySelector(selector);

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [TesterComponent],
        }).compileComponents();

        fixture = TestBed.createComponent(TesterComponent);
        testerComponent = fixture.componentInstance;
    });

    it('should show No data', () => {
        fixture.detectChanges();
        const noDataDiv = getElementById('#noData');
        expect(noDataDiv.textContent).toEqual('No data');
    });

    it('should show lists', () => {
        const testArray = ['Test1', 'Test2', 'Test3'];
        testerComponent.setInput(testArray);
        fixture.detectChanges();
        const divList = getElementById('#dataList');
        for (let i = 0; i < divList.children.length; i++) {
            expect(divList.children[i].textContent).toEqual(testArray[i]);
        }
    });

    it('should color even length strings to green', () => {
        testerComponent.setInput(['Even']);
        fixture.detectChanges();
        const divList = getElementById('#dataList');
        expect((divList.children[0] as HTMLElement).style.color).toEqual('green');
    });

    it('should color odd length strings to red', () => {
        testerComponent.setInput(['Odd']);
        fixture.detectChanges();
        const divList = getElementById('#dataList');
        expect((divList.children[0] as HTMLElement).style.color).toEqual('red');
    });
});