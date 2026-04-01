import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TopbarComponent } from './topbar.component';
import { LucideAngularModule, Search, Bell, HelpCircle, Settings, User } from 'lucide-angular';
import { importProvidersFrom } from '@angular/core';

describe('TopbarComponent', () => {
  let component: TopbarComponent;
  let fixture: ComponentFixture<TopbarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TopbarComponent],
      providers: [
        importProvidersFrom(LucideAngularModule.pick({ Search, Bell, HelpCircle, Settings, User }))
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(TopbarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should emit searchQuery event on onSearch', () => {
    spyOn(component.searchQuery, 'emit');
    component.onSearch('test query');
    expect(component.searchQuery.emit).toHaveBeenCalledWith('test query');
  });
});
