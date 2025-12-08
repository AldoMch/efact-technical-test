import { Component, inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { DocumentService } from '../../core/services/document.service';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.scss']
})
export class DashboardComponent implements OnInit {
  private docService = inject(DocumentService);
  private sanitizer = inject(DomSanitizer);
  private cd = inject(ChangeDetectorRef);
  private router = inject(Router);

  currentView: 'pdf' | 'xml' | 'cdr' = 'pdf';
  ticketID = '571cc3a3-5b1f-4855-af26-0de6e7c5475f';

  pdfUrl: SafeResourceUrl | null = null;
  xmlContent: string = '';
  cdrContent: string = '';
  isLoading = false;

  ngOnInit() {
    this.loadPdf();
  }

  loadPdf() {
    this.currentView = 'pdf';
    if (this.pdfUrl) return;

    this.isLoading = true;
    this.docService.getPdf().subscribe({
      next: (blob) => {
        const objectUrl = URL.createObjectURL(blob);
        const urlWithParams = objectUrl + '#navpanes=0&toolbar=1&view=FitH';

        this.pdfUrl = this.sanitizer.bypassSecurityTrustResourceUrl(urlWithParams);
        this.isLoading = false;
        // Uso de ChangeDetectorRef.detectChanges() manualmente porque la respuesta
        // del servicio es asíncrona y, en ocasiones, Angular no detecta el cambio
        // de estado de isLoading inmediatamente, causando que la UI parezca trabada
        this.cd.detectChanges();
      },
      error: (err) => {
        console.error('Error PDF', err);
        this.isLoading = false;
        this.cd.detectChanges();
      }
    });
  }

  loadXml() {
    this.currentView = 'xml';

    this.isLoading = true;
    this.docService.getXml().subscribe({
      next: (text) => {
        this.xmlContent = text;
        this.isLoading = false;
        this.cd.detectChanges();
      },
      error: (err) => {
        console.error(err);
        this.isLoading = false;
        this.cd.detectChanges();
      }
    });
  }

  loadCdr() {
    this.currentView = 'cdr';
    this.isLoading = true;
    this.docService.getCdr().subscribe({
      next: (text) => {
        this.cdrContent = text;
        this.isLoading = false;
        this.cd.detectChanges();
      },
      error: (err) => {
        console.error(err);
        this.isLoading = false;
        this.cd.detectChanges();
      }
    });
  }

  logout() {
    localStorage.removeItem('access_token');
    this.router.navigate(['/login'], { replaceUrl: true });
  }
}