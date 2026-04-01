import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { 
  LucideIconData, 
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
  Activity 
} from 'lucide-angular';

interface MenuItem {
  id: string;
  label: string;
  icon: any;
  route: string;
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule, LucideAngularModule],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css'
})
export class SidebarComponent {
  readonly menuItems = signal<MenuItem[]>([
    { id: 'requirements', label: 'Requirements', icon: 'layout-dashboard', route: '/requirements' }
  ]);
  // collapsed state for hamburger menu
  collapsed = signal(false);

  toggleCollapsed() {
    this.collapsed.set(!this.collapsed());
  }
}
