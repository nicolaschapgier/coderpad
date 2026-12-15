import { ComponentFixture, TestBed } from '@angular/core/testing';
import { InventoryComponent, PreviewModule } from './inventory-component';

describe('InventoryComponent', () => {
    let fixture: ComponentFixture<InventoryComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [PreviewModule],
        }).compileComponents();

        fixture = TestBed.createComponent(InventoryComponent);
    });

    it('should emit the product of the three most frequent IDs', () => {
        fixture.componentRef.setInput('inventory', [12, 12, 12, 7, 7, 3, 3, 3, 3, 20, 20]);
        fixture.detectChanges();

        let emittedProduct: number | undefined;
        fixture.componentInstance.product.subscribe((value) => {
            emittedProduct = value;
        });

        const button: HTMLButtonElement = fixture.nativeElement.querySelector('button');
        button.click();

        expect(emittedProduct).toBe(252);
    });

    it('should use the three smallest IDs to break frequency ties', () => {
        fixture.componentRef.setInput('inventory', [6, 6, 6, 5, 5, 5, 1, 1, 1, 2, 2, 2]);
        fixture.detectChanges();

        let emittedProduct: number | undefined;
        fixture.componentInstance.product.subscribe((value) => {
            emittedProduct = value;
        });

        const button: HTMLButtonElement = fixture.nativeElement.querySelector('button');
        button.click();

        expect(emittedProduct).toBe(10);
    });
});
