import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserService } from '../../services/user-service/user-service';
import { SubManager } from '../../services/sun-dashboard/sub-manager';
import { Sites } from '../../services/sun-dashboard/sub-manager';
import { Router } from '@angular/router';
import { SiteService } from '../../services/site-service/site-service';
  
@Component({
  selector: 'app-sub-dashboard',
  imports: [CommonModule],
  templateUrl: './sub-dashboard.html',
  styleUrl: './sub-dashboard.css'
})
export class SubDashboard implements OnInit {
  private subManager = inject(SubManager);
  private userService = inject(UserService);
  private router = inject(Router);
  private siteService = inject(SiteService);

  sites: Sites[] = [];

  ngOnInit() {
    const currentUser = this.userService.getCurrentUser();
    if (currentUser?.Email) {
      this.subManager.getSites(currentUser.Email).subscribe({
        next: (data) => {
          this.sites = data;
          console.log("Sites loaded:", this.sites);
        },
        error: (err) => {
          console.error("Failed to load sites", err);
        }
      });
    } else {
      console.error("No user email available to load sites");
    }
  }

  onSelectSite(site: Sites) {
    this.siteService.setCurrentSite(site);
    this.router.navigate(['/sub-manager-dashboard', site.Id]);
  }
}
