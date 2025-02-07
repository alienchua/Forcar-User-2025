import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';

@Component({
  selector: 'app-invoice-details',
  templateUrl: './invoice-details.page.html',
  styleUrls: ['./invoice-details.page.scss'],
  standalone: false
})
export class InvoiceDetailsPage implements OnInit {

  constructor(private nav: NavController) { }

  ngOnInit() {
  }

  toLoan() {
    this.nav.navigateForward('loan1')
  }

}
