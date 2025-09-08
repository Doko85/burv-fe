import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { RouterModule } from '@angular/router';

import { filter } from 'rxjs';

@Component({
  selector: 'app-breadcrumb',
  imports: [RouterModule, CommonModule],
  templateUrl: './breadcrumb.component.html',
  styleUrl: './breadcrumb.component.scss',
})
export class BreadcrumbComponent implements OnInit {
  breadcrumbs: { label: string; url: string }[] = [];

  private router = inject(Router);
  private route = inject(ActivatedRoute);

  breadcrumbHierarchy: Record<string, string> = {
    '/atti-validati': '/dashboard-burv',
    '/validati-I-II/vedi-tutti': '/atti-validati',
    '/validati-I-II/validati': '/atti-validati/atti-parte-I-II',
    '/validati-I-II/associati': '/atti-validati/atti-parte-I-II',
    '/validati-III-IV/associati': '/atti-validati/atti-parte-III-IV',
    '/validati-III-IV/vedi-tutti': '/atti-validati',
    '/validati-III-IV/validati': '/atti-validati/atti-parte-III-IV',
    '/atti-validati/atti-parte-I-II': '/atti-validati',
    '/atti-validati/atti-parte-III-IV': '/atti-validati',
    '/atti-non-validati': '/dashboard-burv',
    '/atti-non-validati/atti-parte-I-II': '/atti-non-validati',
    '/non-validati-I-II/atti-in-bozza': '/atti-non-validati/atti-parte-I-II',
    '/non-validati-I-II/dgr-da-validare': '/atti-non-validati/atti-parte-I-II',
    '/non-validati-I-II/dpgr-opgr-143': '/atti-non-validati/atti-parte-I-II',
    '/non-validati-I-II/ddr-odr-integrali-143': '/atti-non-validati/atti-parte-I-II',
    '/non-validati-I-II/ddr-odr-integrali-da-validare': '/atti-non-validati/atti-parte-I-II',
    '/non-validati-I-II/dpgr-opgr-143-solo-oggetto-da-validare': '/atti-non-validati/atti-parte-I-II',
    '/non-validati-I-II/ddr-odr-in-solo-oggetto-da-validare': '/atti-non-validati/atti-parte-I-II',
    '/atti-non-validati/atti-parte-III-IV': '/atti-non-validati',
    '/non-validati-III-IV/atti-in-bozza': '/atti-non-validati/atti-parte-III-IV',
    '/non-validati-III-IV/atti-da-validare-parte-3': '/atti-non-validati/atti-parte-III-IV',
    '/non-validati-III-IV/atti-da-validare-parte-4': '/atti-non-validati/atti-parte-III-IV',
    '/non-validati-III-IV/avvisi-del-presidente-da-validare': '/atti-non-validati/atti-parte-III-IV',
    '/inserimento-atto': '/dashboard-burv',
    '/non-validati-III-IV/vedi-tutti': '/atti-non-validati',
    '/non-validati-I-II/vedi-tutti': '/atti-non-validati',

    // Breadcrumb dinamico: segnalato con "__dynamic__"
    '/cerca-atto': '__dynamic__',
    '/cerca-atto/:id': '__dynamic__',
    '/modifica-atto': '__dynamic__',
    '/modifica-atto/:id': '__dynamic__',
  };

  breadcrumbLabels: Record<string, string> = {
    '/dashboard-burv': 'Home',
    '/atti-non-validati': 'Atti Non Validati',
    '/atti-validati': 'Atti Validati',
    '/validati-I-II/vedi-tutti': 'Validati I-II',
    '/validati-I-II/validati': 'Validati',
    '/validati-I-II/associati': 'Associati',
    '/validati-III-IV/validati': 'Validati',
    '/validati-III-IV/associati': 'Associati',
    '/validati-III-IV/vedi-tutti': 'Validati III-IV',
    '/atti-non-validati/atti-parte-I-II': 'Parte I-II',
    '/atti-non-validati/atti-parte-III-IV': 'Parte III-IV',
    '/atti-validati/atti-parte-I-II': 'Parte I-II',
    '/atti-validati/atti-parte-III-IV': 'Parte III-IV',
    '/non-validati-I-II/atti-in-bozza': 'Atti in Bozza',
    '/cerca-atto': 'Cerca Atto',
    '/cerca-atto/:id': 'Cerca Atto',
    '/modifica-atto': 'Modifica Atto',
    '/modifica-atto/:id': 'Modifica Atto',
    '/non-validati-III-IV/atti-in-bozza': 'Atti in Bozza',
    '/non-validati-III-IV/atti-da-validare-parte-3': 'Atti da validare parte III',
    '/non-validati-III-IV/atti-da-validare-parte-4': 'Atti da validare parte IV',
    '/non-validati-III-IV/avvisi-del-presidente-da-validare': 'Avvisi del presidente',
    '/inserimento-atto': 'Inserimento atto',
    '/non-validati-III-IV/vedi-tutti': 'Gestione Inserzioni',
    '/non-validati-I-II/vedi-tutti': 'Gestione Inserzioni',
    '/non-validati-I-II/dgr-da-validare': 'DGR',
    '/non-validati-I-II/dpgr-opgr-143': 'DPGR OPGR Integrali da 143',
    '/non-validati-I-II/ddr-odr-integrali-143': 'DDR ODR Integrali da 143',
    '/non-validati-I-II/ddr-odr-integrali-da-validare': 'DDR ODR Integrali',
    '/non-validati-I-II/dpgr-opgr-143-solo-oggetto-da-validare': 'DPGR OPGR 143 solo oggetto',
    '/non-validati-I-II/ddr-odr-in-solo-oggetto-da-validare': 'DDR ODR solo oggetto',
  };

  ngOnInit() {
    this.router.events.pipe(filter((event) => event instanceof NavigationEnd)).subscribe((event: NavigationEnd) => {
      const currentUrl = event.urlAfterRedirects.split('?')[0];
      const fullUrl = event.urlAfterRedirects;

      // Genera nuova breadcrumb
      this.breadcrumbs = this.getBreadcrumbTrail(currentUrl, fullUrl);

      // Salva breadcrumb attuale DOPO averla calcolata
      sessionStorage.setItem('lastBreadcrumbTrail', JSON.stringify(this.breadcrumbs));
      sessionStorage.setItem('lastFullUrl', fullUrl);
    });
  }

  /*getBreadcrumbTrail(currentUrl: string, fullUrl: string): { label: string; url: string }[] {
    const trail: { label: string; url: string }[] = [];

    const isDynamic = this.breadcrumbHierarchy[currentUrl] === '__dynamic__';

    if (isDynamic) {
      const previous = sessionStorage.getItem('lastBreadcrumbTrail');
      if (previous) {
        try {
          const previousTrail = JSON.parse(previous);
          const dynamicLabel = this.breadcrumbLabels[currentUrl] ?? 'Pagina';

          return [...previousTrail, { label: dynamicLabel, url: fullUrl }];
        } catch (e) {
          console.error('Errore nel parsing della breadcrumb precedente:', e);
        }
      }
    }

    let url = currentUrl;

    while (url) {
      const label = this.breadcrumbLabels[url];
      if (label) {
        // Ricostruzione con query string se necessario
        const fullUrlWithParams = (url === currentUrl) ? fullUrl : url;
        trail.unshift({ label, url: fullUrlWithParams });
      }
      const parent = this.breadcrumbHierarchy[url];
      url = parent === '__dynamic__' ? '' : parent;
    }

    return trail;
  }*/

  /*getBreadcrumbTrail(currentUrl: string, fullUrl: string): { label: string; url: string }[] {
    const trail: { label: string; url: string }[] = [];

    const normalizedUrl = this.normalizePath(currentUrl);
    const isDynamic = this.breadcrumbHierarchy[normalizedUrl] === '__dynamic__';

    if (isDynamic) {
      const previous = sessionStorage.getItem('lastBreadcrumbTrail');
      if (previous) {
        try {
          const previousTrail = JSON.parse(previous);
          const dynamicLabel = this.breadcrumbLabels[normalizedUrl] ?? '';

          const lastLabel = previousTrail[previousTrail.length - 1]?.label;
          if (lastLabel === dynamicLabel) {
            return previousTrail;
          }

          return [...previousTrail, { label: dynamicLabel, url: fullUrl }];
        } catch (e) {
          console.error('Errore nel parsing della breadcrumb precedente:', e);
        }
      }
    }

    let url = normalizedUrl;

    while (url) {
      const label = this.breadcrumbLabels[url];
      if (label) {
        const fullUrlWithParams = url === normalizedUrl ? fullUrl : url;
        trail.unshift({ label, url: fullUrlWithParams });
      }
      const parent = this.breadcrumbHierarchy[url];
      url = parent === '__dynamic__' ? '' : parent;
    }

    return trail;
  }*/

  private normalizePath(path: string): string {
    for (const definedPath of Object.keys(this.breadcrumbHierarchy)) {
      const regexPath = definedPath.replace(/:[^/]+/g, '[^/]+');
      const regex = new RegExp('^' + regexPath + '$');
      if (regex.test(path)) {
        return definedPath;
      }
    }
    return path;
  }

  getBreadcrumbTrail(currentUrl: string, fullUrl: string): { label: string; url: string }[] {
    const trail: { label: string; url: string }[] = [];

    const normalizedUrl = this.normalizePath(currentUrl);
    const isDynamic = this.breadcrumbHierarchy[normalizedUrl] === '__dynamic__';

    if (isDynamic) {
      const previous = sessionStorage.getItem('lastBreadcrumbTrail');
      const dynamicLabel = this.breadcrumbLabels[normalizedUrl] ?? 'Pagina';

      if (previous) {
        try {
          const previousTrail = JSON.parse(previous);

          // Etichetta dell'ultimo e del penultimo
          const lastLabel = previousTrail[previousTrail.length - 1]?.label;
          const beforeLastLabel = previousTrail[previousTrail.length - 2]?.label;

          if (beforeLastLabel === dynamicLabel) {
            // rimuovo l'ultimo
            previousTrail.pop();
            return previousTrail;
          }

          if (lastLabel === dynamicLabel) {
            return previousTrail;
          }

          // Caso normale: aggiungo in fondo
          return [...previousTrail, { label: dynamicLabel, url: fullUrl }];
        } catch (e) {
          console.error('Errore nel parsing della breadcrumb precedente:', e);
        }
      }

      return [
        { label: this.breadcrumbLabels['/dashboard-burv'], url: '/dashboard-burv' },
        { label: dynamicLabel, url: fullUrl },
      ];
    }

    // Caso normale (non dinamico)
    let url = normalizedUrl;
    while (url) {
      const label = this.breadcrumbLabels[url];
      if (label) {
        const fullUrlWithParams = url === normalizedUrl ? fullUrl : url;
        trail.unshift({ label, url: fullUrlWithParams });
      }
      const parent = this.breadcrumbHierarchy[url];
      url = parent === '__dynamic__' ? '' : parent;
    }

    return trail;
  }
}
