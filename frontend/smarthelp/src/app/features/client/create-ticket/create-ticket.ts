import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatDividerModule } from '@angular/material/divider';
import { TicketService } from '../../../core/services/ticket.service';
import { CreateTicketRequest } from '../../../shared/models/ticket.models';
import { Priority } from '../../../shared/enums/priority.enum';
import { FileUploadComponent } from '../../../shared/components/file-upload/file-upload';
import { FileUploadResponse } from '../../../shared/models/dashboard.models';

@Component({
  selector: 'app-create-ticket',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatSnackBarModule,
    MatProgressSpinnerModule,
    MatIconModule,
    MatChipsModule,
    MatDividerModule,
    FileUploadComponent,
  ],
  templateUrl: './create-ticket.html',
  styleUrl: './create-ticket.css',
})
export class CreateTicketComponent implements OnInit {
  ticketForm: FormGroup;
  isLoading = false;
  uploadedFiles: FileUploadResponse[] = [];
  priorities = [
    { value: Priority.LOW, label: 'Faible', description: 'Problème mineur' },
    { value: Priority.MEDIUM, label: 'Moyenne', description: 'Problème standard' },
    { value: Priority.HIGH, label: 'Élevée', description: 'Problème important' },
    { value: Priority.URGENT, label: 'Urgente', description: 'Problème critique' },
  ];

  // Expose enum to template
  Priority = Priority;

  constructor(
    private fb: FormBuilder,
    private ticketService: TicketService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {
    this.ticketForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(5)]],
      description: ['', [Validators.required, Validators.minLength(10)]],
      priority: [Priority.MEDIUM, [Validators.required]],
    });
  }

  ngOnInit(): void {}

  onSubmit(): void {
    if (this.ticketForm.valid) {
      this.isLoading = true;
      const ticketData: CreateTicketRequest = this.ticketForm.value;

      this.ticketService.createTicket(ticketData).subscribe({
        next: (ticket) => {
          this.isLoading = false;
          this.snackBar.open('Ticket créé avec succès!', 'Fermer', { duration: 3000 });
          this.router.navigate(['/client/tickets', ticket.id]);
        },
        error: (error) => {
          this.isLoading = false;
          this.snackBar.open('Erreur lors de la création du ticket', 'Fermer', { duration: 5000 });
          console.error('Error creating ticket:', error);
        },
      });
    }
  }

  onFilesUploaded(files: FileUploadResponse[]): void {
    this.uploadedFiles = files;
    this.snackBar.open(`${files.length} fichier(s) uploadé(s) avec succès`, 'Fermer', {
      duration: 3000,
    });
  }

  removeFile(fileId: number): void {
    this.uploadedFiles = this.uploadedFiles.filter((file) => file.id !== fileId);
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
      case 'zip':
      case 'rar':
        return 'archive';
      default:
        return 'attach_file';
    }
  }

  formatFileSize(bytes: number): string {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  }

  getPriorityColor(priority: Priority): string {
    switch (priority) {
      case Priority.LOW:
        return 'basic';
      case Priority.MEDIUM:
        return 'accent';
      case Priority.HIGH:
        return 'warn';
      case Priority.URGENT:
        return 'warn';
      default:
        return 'basic';
    }
  }

  getPriorityIcon(priority: Priority): string {
    switch (priority) {
      case Priority.LOW:
        return 'keyboard_arrow_down';
      case Priority.MEDIUM:
        return 'remove';
      case Priority.HIGH:
        return 'keyboard_arrow_up';
      case Priority.URGENT:
        return 'priority_high';
      default:
        return 'remove';
    }
  }
}
