import { Injectable } from '@angular/core';
import { HttpClient, HttpEvent, HttpEventType } from '@angular/common/http';
import { Observable } from 'rxjs';
import { FileUploadResponse } from '../../shared/models/dashboard.models';

@Injectable({
  providedIn: 'root',
})
export class FileService {
  private readonly API_URL = 'http://localhost:8080/api';

  constructor(private http: HttpClient) {}

  /**
   * Upload file
   */
  uploadFile(file: File, ticketId?: number): Observable<FileUploadResponse> {
    const formData = new FormData();
    formData.append('file', file);

    if (ticketId) {
      formData.append('ticketId', ticketId.toString());
    }

    return this.http.post<FileUploadResponse>(`${this.API_URL}/files/upload`, formData);
  }

  /**
   * Upload file with progress tracking
   */
  uploadFileWithProgress(file: File, ticketId?: number): Observable<HttpEvent<any>> {
    const formData = new FormData();
    formData.append('file', file);

    if (ticketId) {
      formData.append('ticketId', ticketId.toString());
    }

    return this.http.post<FileUploadResponse>(`${this.API_URL}/files/upload`, formData, {
      reportProgress: true,
      observe: 'events',
    });
  }

  /**
   * Download file
   */
  downloadFile(fileId: number): Observable<Blob> {
    return this.http.get(`${this.API_URL}/files/${fileId}/download`, {
      responseType: 'blob',
    });
  }

  /**
   * Delete file
   */
  deleteFile(fileId: number): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/files/${fileId}`);
  }
}
