import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { MatDividerModule } from '@angular/material/divider';
import { MatListModule } from '@angular/material/list';
import { MatExpansionModule } from '@angular/material/expansion';
import { TicketService } from '../../../core/services/ticket.service';
import { FileService } from '../../../core/services/file.service';
import { NotificationService } from '../../../core/services/notification.service';
import {
  TicketResponse,
  TicketComment,
  TicketAttachment,
} from '../../../shared/models/ticket.models';
import { TicketStatus } from '../../../shared/enums/ticket-status.enum';
import { Priority } from '../../../shared/enums/priority.enum';
import { FileUploadComponent } from '../../../shared/components/file-upload/file-upload';

@Component({
  selector: 'app-ticket-details',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    ReactiveFormsModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatFormFieldModule,
    MatInputModule,
    MatProgressSpinnerModule,
    MatSnackBarModule,
    MatDividerModule,
    MatListModule,
    MatExpansionModule,
    FileUploadComponent,
  ],
  templateUrl: './ticket-details.html',
  styleUrl: './ticket-details.css',
})
export class TicketDetailsComponent implements OnInit {
  ticket: TicketResponse | null = null;
  comments: TicketComment[] = [];
  attachments: TicketAttachment[] = [];
  isLoading = false;
  isAddingComment = false;
  commentForm: FormGroup;
  ticketId: number | undefined = undefined;

  // Expose enums to template
  TicketStatus = TicketStatus;
  Priority = Priority;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private ticketService: TicketService,
    private fileService: FileService,
    private notificationService: NotificationService,
    private snackBar: MatSnackBar,
    private fb: FormBuilder
  ) {
    this.commentForm = this.fb.group({
      content: ['', [Validators.required, Validators.minLength(1)]],
    });
  }

  ngOnInit(): void {
    this.route.params.subscribe((params) => {
      this.ticketId = +params['id'];
      if (this.ticketId) {
        this.loadTicketDetails();
        this.loadComments();
        this.loadAttachments();
      }
    });
  }

  loadTicketDetails(): void {
    if (!this.ticketId) return;

    this.isLoading = true;
    this.ticketService.getTicket(this.ticketId).subscribe({
      next: (ticket: TicketResponse) => {
        this.ticket = ticket;
        this.isLoading = false;
      },
      error: (error: any) => {
        console.error('Error loading ticket:', error);
        this.notificationService.error('Erreur lors du chargement du ticket');
        this.isLoading = false;
      },
    });
  }

  loadComments(): void {
    if (!this.ticketId) return;

    this.ticketService.getTicketComments(this.ticketId).subscribe({
      next: (comments) => {
        this.comments = comments;
      },
      error: (error) => {
        console.error('Error loading comments:', error);
      },
    });
  }

  loadAttachments(): void {
    if (!this.ticketId) return;

    this.ticketService.getTicketAttachments(this.ticketId).subscribe({
      next: (attachments) => {
        this.attachments = attachments;
      },
      error: (error) => {
        console.error('Error loading attachments:', error);
      },
    });
  }

  addComment(): void {
    if (this.commentForm.valid && this.ticketId) {
      this.isAddingComment = true;
      const content = this.commentForm.get('content')?.value;

      this.ticketService.addComment(this.ticketId, content).subscribe({
        next: (comment) => {
          this.comments.push(comment);
          this.commentForm.reset();
          this.isAddingComment = false;
          this.notificationService.success('Commentaire ajouté avec succès');
        },
        error: (error) => {
          console.error('Error adding comment:', error);
          this.notificationService.error("Erreur lors de l'ajout du commentaire");
          this.isAddingComment = false;
        },
      });
    }
  }

  onFileUploaded(file: any): void {
    this.notificationService.success('Fichier uploadé avec succès');
    this.loadAttachments();
  }

  downloadAttachment(attachment: TicketAttachment): void {
    this.fileService.downloadFile(attachment.id).subscribe({
      next: (blob) => {
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = attachment.fileName;
        link.click();
        window.URL.revokeObjectURL(url);
      },
      error: (error) => {
        console.error('Error downloading file:', error);
        this.notificationService.error('Erreur lors du téléchargement du fichier');
      },
    });
  }

  getStatusColor(status: TicketStatus): string {
    switch (status) {
      case TicketStatus.OPEN:
        return 'primary';
      case TicketStatus.IN_PROGRESS:
        return 'accent';
      case TicketStatus.RESOLVED:
        return 'warn';
      case TicketStatus.CLOSED:
        return '';
      default:
        return 'primary';
    }
  }

  getPriorityColor(priority: Priority): string {
    switch (priority) {
      case Priority.LOW:
        return 'primary';
      case Priority.MEDIUM:
        return 'accent';
      case Priority.HIGH:
        return 'warn';
      case Priority.URGENT:
        return 'warn';
      default:
        return 'primary';
    }
  }

  formatDate(dateString: string): string {
    return new Date(dateString).toLocaleString('fr-FR');
  }

  goBack(): void {
    this.router.navigate(['/client/tickets']);
  }
}
