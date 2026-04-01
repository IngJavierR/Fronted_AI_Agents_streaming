import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SidebarComponent } from './sidebar.component';
import { provideRouter } from '@angular/router';
import { 
  LucideAngularModule, 
  LayoutDashboard, 
  FileText, 
  DraftingCompass, 
  ClipboardCheck, 
  ShieldAlert, 
  Network, 
  MessageSquareCode, 
  Wrench, 
  TestTube, 
  CloudDownload, 
  Rocket, 
  Activity,
  User 
} from 'lucide-angular';
import { importProvidersFrom } from '@angular/core';

describe('SidebarComponent', () => {
  let component: SidebarComponent;
  let fixture: ComponentFixture<SidebarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SidebarComponent],
      providers: [
        provideRouter([]),
        importProvidersFrom(LucideAngularModule.pick({ 
          LayoutDashboard, 
          FileText, 
          DraftingCompass, 
          ClipboardCheck, 
          ShieldAlert, 
          Network, 
          MessageSquareCode, 
          Wrench, 
          TestTube, 
          CloudDownload, 
          Rocket, 
          Activity,
          User
        }))
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(SidebarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have 12 menu items', () => {
    expect(component.menuItems().length).toBe(12);
  });
});
