import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ContentService } from '../../services/content.service';

@Component({
  selector: 'app-formulario',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './formulario.component.html',
  styleUrl: './formulario.component.css'
})
export class FormularioComponent {
  formData = {
    home: '',
    contact: '',
    login: '',
    register: ''
  };

  constructor(private contentService: ContentService) { }

  atualizar() {
    this.contentService.updateContent(this.formData);
  }
}