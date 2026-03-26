import { Component } from '@angular/core';
import { AuthenticateService } from '../services/auth.service';
import { CrudService } from '../services/crud.service';
import { Storage, getDownloadURL, ref, uploadBytesResumable } from '@angular/fire/storage';
import { MessageService } from '../services/message.service';
import { Router } from '@angular/router';
import { IProduto } from './produtos.interface';


@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
})
export class HomePage {

 produtos: IProduto[] = [

  {
    id: '123',
    nome: 'Chocolate',
    descricao: 'Muito bom',
    preco: '1243',
  },

  {
    id: '124',
    nome: 'Café',
    descricao: 'Café torrado e moído',
    preco: '1590',
  },
  {
    id: '125',
    nome: 'Leite',
    descricao: 'Leite integral 1L',
    preco: '5,50',
  },
  {
    id: '126',
    nome: 'Pão de Forma',
    descricao: 'Pão macio e fresco',
    preco: '820',
  },
  {
    id: '127',
    nome: 'Arroz',
    descricao: 'Arroz branco tipo 1',
    preco: '2200',
  },
  {
    id: '128',
    nome: 'Feijão',
    descricao: 'Feijão carioca',
    preco: '980',
  },
  {
    id: '129',
    nome: 'Macarrão',
    descricao: 'Espaguete tradicional',
    preco: '475',
  },
  {
    id: '130',
    nome: 'Molho de Tomate',
    descricao: 'Molho pronto tradicional',
    preco: '360',
  },
  {
    id: '131',
    nome: 'Queijo',
    descricao: 'Queijo mussarela fatiado',
    preco: '1890',
  },
  {
    id: '132',
    nome: 'Presunto',
    descricao: 'Presunto cozido fatiado',
    preco: '1640',
  },
  {
    id: '133',
    nome: 'Refrigerante',
    descricao: 'Bebida gaseificada 2L',
    preco: '999',
  },
  {
    id: '134',
    nome: 'Suco',
    descricao: 'Suco natural de laranja',
    preco: '730',
  },
  {
    id: '135',
    nome: 'Água Mineral',
    descricao: 'Garrafa 500ml',
    preco: '250',
  },
  {
    id: '136',
    nome: 'Biscoito',
    descricao: 'Biscoito recheado',
    preco: '399',
  },
  {
    id: '137',
    nome: 'Iogurte',
    descricao: 'Iogurte natural',
    preco: '680',
  },
  {
    id: '138',
    nome: 'Manteiga',
    descricao: 'Manteiga com sal',
    preco: '1120',
  },
  {
    id: '139',
    nome: 'Ovos',
    descricao: 'Cartela com 12 unidades',
    preco: '1470',
  },
  {
    id: '140',
    nome: 'Açúcar',
    descricao: 'Açúcar refinado 1kg',
    preco: '440',
  },
  {
    id: '141',
    nome: 'Sal',
    descricao: 'Sal refinado',
    preco: '210',
  },
  {
    id: '142',
    nome: 'Óleo',
    descricao: 'Óleo de soja 900ml',
    preco: '90',
  },
  {
    id: '143',
    nome: 'Farinha de Trigo',
    descricao: 'Farinha especial 1kg',
    preco: '560',
  }

];

}
