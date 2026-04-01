import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RequirementsComponent } from './requirements.component';
import { provideRouter } from '@angular/router';
import { LucideAngularModule, Rocket } from 'lucide-angular';
import { importProvidersFrom } from '@angular/core';

describe('RequirementsComponent', () => {
  let component: RequirementsComponent;
  let fixture: ComponentFixture<RequirementsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RequirementsComponent],
      providers: [
        provideRouter([]),
        importProvidersFrom(LucideAngularModule.pick({ Rocket }))
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(RequirementsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
