import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatChipsModule } from '@angular/material/chips';
import { FileService } from '../../../core/services/file.service';
import { NotificationService } from '../../../core/services/notification.service';
import { FileUploadResponse } from '../../models/dashboard.models';
import { HttpEvent, HttpEventType } from '@angular/common/http';

@Component({
  selector: 'app-file-upload',
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatProgressBarModule,
    MatChipsModule,
  ],
  templateUrl: './file-upload.html',
  styleUrl: './file-upload.css',
})
export class FileUploadComponent implements OnInit {
  @Input() ticketId?: number;
  @Input() maxFiles = 5;
  @Input() maxFileSize = 10 * 1024 * 1024; // 10MB
  @Input() acceptedTypes = '.jpg,.jpeg,.png,.gif,.pdf,.doc,.docx,.txt';
  @Output() filesUploaded = new EventEmitter<FileUploadResponse[]>();

  files: File[] = [];
  isDragOver = false;
  isUploading = false;
  uploadProgress = 0;
  uploadedFiles: FileUploadResponse[] = [];

  constructor(private fileService: FileService, private notificationService: NotificationService) {}

  ngOnInit(): void {}

  onDragOver(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragOver = true;
  }

  onDragLeave(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragOver = false;
  }

  onDrop(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragOver = false;

    const files = event.dataTransfer?.files;
    if (files) {
      this.handleFiles(Array.from(files));
    }
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files) {
      this.handleFiles(Array.from(input.files));
    }
  }

  private handleFiles(files: File[]): void {
    const validFiles: File[] = [];
    const errors: string[] = [];

    files.forEach((file) => {
      if (this.files.length + validFiles.length >= this.maxFiles) {
        errors.push(`Maximum ${this.maxFiles} fichiers autorisés`);
        return;
      }

      if (file.size > this.maxFileSize) {
        errors.push(
          `${file.name} est trop volumineux (max ${this.formatFileSize(this.maxFileSize)})`
        );
        return;
      }

      if (!this.isValidFileType(file)) {
        errors.push(`${file.name} n'est pas un type de fichier autorisé`);
        return;
      }

      validFiles.push(file);
    });

    if (errors.length > 0) {
      this.notificationService.warning(errors.join(', '));
    }

    this.files = [...this.files, ...validFiles];
  }

  private isValidFileType(file: File): boolean {
    const allowedTypes = this.acceptedTypes.split(',').map((type) => type.trim().toLowerCase());
    const fileExtension = '.' + file.name.split('.').pop()?.toLowerCase();
    return allowedTypes.includes(fileExtension);
  }

  removeFile(index: number): void {
    this.files.splice(index, 1);
  }

  uploadFiles(): void {
    if (this.files.length === 0) return;

    this.isUploading = true;
    this.uploadProgress = 0;

    const uploadPromises = this.files.map((file, index) => {
      return this.fileService.uploadFileWithProgress(file, this.ticketId).toPromise();
    });

    Promise.all(uploadPromises)
      .then((results) => {
        this.uploadedFiles = results
          .filter((result) => result !== undefined)
          .map((result) => {
            const event = result as HttpEvent<any>;
            if (event.type === HttpEventType.Response) {
              return event.body as FileUploadResponse;
            }
            return null;
          })
          .filter((file) => file !== null) as FileUploadResponse[];
        this.filesUploaded.emit(this.uploadedFiles);
        this.notificationService.success(
          `${this.uploadedFiles.length} fichier(s) uploadé(s) avec succès`
        );
        this.files = [];
        this.uploadProgress = 100;
      })
      .catch((error) => {
        this.notificationService.error("Erreur lors de l'upload des fichiers");
        console.error('Upload error:', error);
      })
      .finally(() => {
        this.isUploading = false;
        setTimeout(() => {
          this.uploadProgress = 0;
        }, 1000);
      });
  }

  formatFileSize(bytes: number): string {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  }

  getFileIcon(fileName: string): string {
    const extension = fileName.split('.').pop()?.toLowerCase();
    switch (extension) {
      case 'pdf':
        return 'picture_as_pdf';
      case 'jpg':
      case 'jpeg':
      case 'png':
      case 'gif':
        return 'image';
      case 'doc':
      case 'docx':
        return 'description';
      case 'txt':
        return 'text_snippet';
      default:
        return 'attach_file';
    }
  }
}
