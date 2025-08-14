import { Injectable } from '@angular/core';

export interface Site {
    Id: number;
    Name: string;
}

@Injectable({
  providedIn: 'root'
})
export class SiteService {
  private currentSite: Site | null = null;

  setCurrentSite(site: Site) {
    this.currentSite = site;
  }

  getCurrentSite() {
    return this.currentSite;
  }
}