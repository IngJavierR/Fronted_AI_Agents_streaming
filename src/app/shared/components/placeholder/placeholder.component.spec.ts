import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FeaturePlaceholderComponent } from './placeholder.component';
import { provideRouter } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

describe('FeaturePlaceholderComponent', () => {
  let component: FeaturePlaceholderComponent;
  let fixture: ComponentFixture<FeaturePlaceholderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FeaturePlaceholderComponent],
      providers: [
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: {
            data: of({ title: 'Test Feature' })
          }
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(FeaturePlaceholderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display the title from route data', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h2')?.textContent).toContain('Test Feature');
  });
});
