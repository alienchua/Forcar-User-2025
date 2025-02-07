import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';
import { TranslateService } from '@ngx-translate/core';
import firebase from 'firebase';
@Component({
  selector: 'app-loan3',
  templateUrl: './loan3.page.html',
  styleUrls: ['./loan3.page.scss'],
  standalone: false
})
export class Loan3Page implements OnInit {



  constructor(private nav: NavController, private translate: TranslateService,) { }

  faqlist = [];
  trigger;
  ngOnInit() {
    firebase.database().ref('/faqlist').once('value', data => {
      this.faqlist = Object.values(data.val()).sort((a, b) => {
        if (a['title'] < b['title']) {
          return -1;
        }
        if (a['title'] > b['title']) {
          return 1;
        }
        return 0;
      });
    })
  }

  back() {
    this.nav.pop()
  }

}
