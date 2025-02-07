import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';
import { TranslateService } from '@ngx-translate/core';
@Component({
  selector: 'app-forsupportemergencycall',
  templateUrl: './forsupportemergencycall.page.html',
  styleUrls: ['./forsupportemergencycall.page.scss'],
  standalone: false
})
export class ForsupportemergencycallPage implements OnInit {

  constructor(
    public nav: NavController,
    public translate: TranslateService
  ) { }

  hotline = [
    { name: "Accidents / Natural disasters", number: '991' },
    { name: "Bomba(Fire Brigade)", number: '994' },
    { name: "Civil Defence", number: '991' },
    { name: 'Police & Ambulance', number: '999' },
    { name: "Red Crescent Society", number: '03-4257-8726' },
    { name: "St.John's Ambulance", number: '03-9285-1576' },

  ];

  ngOnInit() {
  }

  phonecall(x: any) {
    window.open(`tel:${x}`, '_system')
  }

}
