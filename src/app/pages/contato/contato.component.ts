import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contato',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './contato.component.html',
  styleUrl: './contato.component.scss'
})
export class ContatoComponent {
  telefone = '5548988281035'; // Número do WhatsApp (com código do país)
  endereco = 'Praça XV de Novembro, Centro, Florianópolis - SC';
  horarioFuncionamento = {
    semana: 'Segunda a Sexta: 11h às 22h',
    fimSemana: 'Sábado e Domingo: 12h às 23h'
  };

  abrirWhatsApp(): void {
    const mensagem = encodeURIComponent('Olá! Gostaria de fazer um pedido de hotdog!');
    const url = `https://wa.me/${this.telefone}?text=${mensagem}`;
    window.open(url, '_blank');
  }

  abrirGoogleMaps(): void {
    const enderecoEncoded = encodeURIComponent(this.endereco);
    const url = `https://www.google.com/maps/search/?api=1&query=${enderecoEncoded}`;
    window.open(url, '_blank');
  }
}
