import { Component } from '@angular/core';
import { AuthenticateService } from '../services/auth.service';
import { CrudService } from '../services/crud.service';
import { Storage, getDownloadURL, ref, uploadBytesResumable } from '@angular/fire/storage';
import { MessageService } from '../services/message.service';
import { Router } from '@angular/router';
import {Livro} from './livro.interface';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
})
export class HomePage {

 livros: Livro[] = [
  {
    isbn: '123',
    titulo: 'Nunca desista dos seus sonhos',
    sinopse:'Livro de Psicanálise',
    paginas:'200',
    data_lancamento: '01/01/2000',
    autor: [
      {nome: 'Augusto Cury', email: 'augusto@hotmail.com'}
    ],
    categoria: [
      {nome:'Científico'},
      {nome:'Auto-ajuda'}
    ],
    editora: {nome: 'Arrow', site: 'editoraarrow.com'}
  },

  {
    isbn: '124',
    titulo: 'O Poder do Hábito',
    sinopse:'Como os hábitos moldam nossa vida',
    paginas:'300',
    data_lancamento: '15/03/2012',
    autor: [{nome: 'Charles Duhigg', email: 'charles@email.com'}],
    categoria: [{nome:'Auto-ajuda'}],
    editora: {nome: 'Random House', site: 'randomhouse.com'}
  },

  {
    isbn: '125',
    titulo: 'Mindset',
    sinopse:'A nova psicologia do sucesso',
    paginas:'280',
    data_lancamento: '10/05/2006',
    autor: [{nome: 'Carol Dweck', email: 'carol@email.com'}],
    categoria: [{nome:'Psicologia'}],
    editora: {nome: 'Ballantine', site: 'ballantine.com'}
  },

  // +18 livros

  {
    isbn: '126',
    titulo: 'Pai Rico Pai Pobre',
    sinopse:'Educação financeira',
    paginas:'250',
    data_lancamento: '01/04/1997',
    autor: [{nome: 'Robert Kiyosaki', email: 'robert@email.com'}],
    categoria: [{nome:'Finanças'}],
    editora: {nome: 'Plataforma 21', site: 'plataforma21.com'}
  },

  {
    isbn: '127',
    titulo: 'O Alquimista',
    sinopse:'Uma jornada espiritual',
    paginas:'208',
    data_lancamento: '01/01/1988',
    autor: [{nome: 'Paulo Coelho', email: 'paulo@email.com'}],
    categoria: [{nome:'Ficção'}],
    editora: {nome: 'Rocco', site: 'rocco.com'}
  },

  {
    isbn: '128',
    titulo: '1984',
    sinopse:'Distopia política',
    paginas:'328',
    data_lancamento: '08/06/1949',
    autor: [{nome: 'George Orwell', email: 'orwell@email.com'}],
    categoria: [{nome:'Ficção'}],
    editora: {nome: 'Secker & Warburg', site: 'seckerwarburg.com'}
  },

  {
    isbn: '129',
    titulo: 'Dom Casmurro',
    sinopse:'Clássico brasileiro',
    paginas:'256',
    data_lancamento: '1899',
    autor: [{nome: 'Machado de Assis', email: 'machado@email.com'}],
    categoria: [{nome:'Romance'}],
    editora: {nome: 'Garnier', site: 'garnier.com'}
  },

  {
    isbn: '130',
    titulo: 'A Revolução dos Bichos',
    sinopse:'Crítica social',
    paginas:'152',
    data_lancamento: '17/08/1945',
    autor: [{nome: 'George Orwell', email: 'orwell@email.com'}],
    categoria: [{nome:'Ficção'}],
    editora: {nome: 'Companhia das Letras', site: 'companhiadasletras.com'}
  },

  {
    isbn: '131',
    titulo: 'O Hobbit',
    sinopse:'Fantasia épica',
    paginas:'310',
    data_lancamento: '21/09/1937',
    autor: [{nome: 'J.R.R. Tolkien', email: 'tolkien@email.com'}],
    categoria: [{nome:'Fantasia'}],
    editora: {nome: 'Allen & Unwin', site: 'allenunwin.com'}
  },

  {
    isbn: '132',
    titulo: 'Harry Potter e a Pedra Filosofal',
    sinopse:'Magia e aventura',
    paginas:'264',
    data_lancamento: '26/06/1997',
    autor: [{nome: 'J.K. Rowling', email: 'jk@email.com'}],
    categoria: [{nome:'Fantasia'}],
    editora: {nome: 'Bloomsbury', site: 'bloomsbury.com'}
  },

  {
    isbn: '133',
    titulo: 'Senhor dos Anéis',
    sinopse:'Trilogia épica',
    paginas:'1000',
    data_lancamento: '1954',
    autor: [{nome: 'J.R.R. Tolkien', email: 'tolkien@email.com'}],
    categoria: [{nome:'Fantasia'}],
    editora: {nome: 'Allen & Unwin', site: 'allenunwin.com'}
  },

  {
    isbn: '134',
    titulo: 'A Sutil Arte de Ligar o F*da-se',
    sinopse:'Autoajuda moderna',
    paginas:'224',
    data_lancamento: '2016',
    autor: [{nome: 'Mark Manson', email: 'mark@email.com'}],
    categoria: [{nome:'Auto-ajuda'}],
    editora: {nome: 'HarperOne', site: 'harperone.com'}
  },

  {
    isbn: '135',
    titulo: 'Código Limpo',
    sinopse:'Boas práticas de programação',
    paginas:'464',
    data_lancamento: '2008',
    autor: [{nome: 'Robert C. Martin', email: 'unclebob@email.com'}],
    categoria: [{nome:'Tecnologia'}],
    editora: {nome: 'Prentice Hall', site: 'prenticehall.com'}
  },

  {
    isbn: '136',
    titulo: 'O Programador Pragmático',
    sinopse:'Carreira em programação',
    paginas:'352',
    data_lancamento: '1999',
    autor: [{nome: 'Andrew Hunt', email: 'hunt@email.com'}],
    categoria: [{nome:'Tecnologia'}],
    editora: {nome: 'Addison-Wesley', site: 'aw.com'}
  },

  {
    isbn: '137',
    titulo: 'Refatoração',
    sinopse:'Melhorando código existente',
    paginas:'448',
    data_lancamento: '1999',
    autor: [{nome: 'Martin Fowler', email: 'fowler@email.com'}],
    categoria: [{nome:'Tecnologia'}],
    editora: {nome: 'Addison-Wesley', site: 'aw.com'}
  },

  {
    isbn: '138',
    titulo: 'Clean Architecture',
    sinopse:'Arquitetura de software',
    paginas:'432',
    data_lancamento: '2017',
    autor: [{nome: 'Robert C. Martin', email: 'unclebob@email.com'}],
    categoria: [{nome:'Tecnologia'}],
    editora: {nome: 'Prentice Hall', site: 'prenticehall.com'}
  },

  {
    isbn: '139',
    titulo: 'Hábitos Atômicos',
    sinopse:'Pequenas mudanças grandes resultados',
    paginas:'320',
    data_lancamento: '2018',
    autor: [{nome: 'James Clear', email: 'james@email.com'}],
    categoria: [{nome:'Auto-ajuda'}],
    editora: {nome: 'Avery', site: 'avery.com'}
  },

  {
    isbn: '140',
    titulo: 'Essencialismo',
    sinopse:'Menos, porém melhor',
    paginas:'272',
    data_lancamento: '2014',
    autor: [{nome: 'Greg McKeown', email: 'greg@email.com'}],
    categoria: [{nome:'Produtividade'}],
    editora: {nome: 'Crown', site: 'crown.com'}
  },

  {
    isbn: '141',
    titulo: 'O Milagre da Manhã',
    sinopse:'Rotina matinal poderosa',
    paginas:'200',
    data_lancamento: '2012',
    autor: [{nome: 'Hal Elrod', email: 'hal@email.com'}],
    categoria: [{nome:'Auto-ajuda'}],
    editora: {nome: 'Hal Elrod', site: 'halelrod.com'}
  },

  {
    isbn: '142',
    titulo: 'Comece pelo Porquê',
    sinopse:'Liderança inspiradora',
    paginas:'256',
    data_lancamento: '2009',
    autor: [{nome: 'Simon Sinek', email: 'simon@email.com'}],
    categoria: [{nome:'Negócios'}],
    editora: {nome: 'Portfolio', site: 'portfolio.com'}
  },

  {
    isbn: '143',
    titulo: 'Do Mil ao Milhão',
    sinopse:'Educação financeira',
    paginas:'192',
    data_lancamento: '2018',
    autor: [{nome: 'Thiago Nigro', email: 'thiago@email.com'}],
    categoria: [{nome:'Finanças'}],
    editora: {nome: 'HarperCollins', site: 'harpercollins.com'}
  }
]

}
