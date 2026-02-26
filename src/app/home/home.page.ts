import { Component } from '@angular/core';
import { AuthenticateService } from '../services/auth.service';
import { CrudService } from '../services/crud.service';
import { Storage, getDownloadURL, ref, uploadBytesResumable } from '@angular/fire/storage';
import { MessageService } from '../services/message.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
})
export class HomePage {

  lista_compras: any[] = [
    { nome: "Fígado", preco: 26.0, marca: "friboi", promocao: true},
    { nome: "chocolate branco", preco: 2.50, marca: "laka", promocao: true},
    { nome: "Blush", preco: 35.50, marca: "Ruby Rose", promocao: false},
    { nome: "Refrigerante", preco: 11.50, marca: "Tuiubaina", promocao: true}
  ];
}
