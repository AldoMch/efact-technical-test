import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
    providedIn: 'root'
})
export class DocumentService {
    private http = inject(HttpClient);

    // Ticket fijo
    private ticket = '571cc3a3-5b1f-4855-af26-0de6e7c5475f';

    // Endpoint base (usando el Proxy)
    private baseUrl = '/api-efact-ose/v1';

    constructor() { }

    // Obtener PDF (Binario)
    getPdf() {
        return this.http.get(`${this.baseUrl}/pdf/${this.ticket}`, {
            // responseType: 'blob' es crucial para manejar el archivo binario del PDF
            // y evitar que Angular intente parsearlo como JSON por defecto.
            responseType: 'blob'
        });
    }

    // Obtener XML
    getXml() {
        return this.http.get(`${this.baseUrl}/xml/${this.ticket}`, {
            responseType: 'text'
        });
    }

    // Obtener CDR
    getCdr() {
        return this.http.get(`${this.baseUrl}/cdr/${this.ticket}`, {
            responseType: 'text'
        });
    }
}