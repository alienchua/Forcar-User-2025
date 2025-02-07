import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';

@Component({
  selector: 'app-loan22',
  templateUrl: './loan22.page.html',
  styleUrls: ['./loan22.page.scss'],
  standalone: false
})
export class Loan22Page implements OnInit {

  constructor(private nav: NavController) { }

  ngOnInit() {
  }

  submit() {
    this.nav.navigateForward('loan3')
  }

  back() {
    this.nav.pop()
  }

}
