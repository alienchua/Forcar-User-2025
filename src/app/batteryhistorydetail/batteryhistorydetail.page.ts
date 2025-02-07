import { Component, OnInit } from '@angular/core';
import { ModalController, NavController } from '@ionic/angular';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-batteryhistorydetail',
  templateUrl: './batteryhistorydetail.page.html',
  styleUrls: ['./batteryhistorydetail.page.scss'],
  standalone: false
})
export class BatteryhistorydetailPage implements OnInit {

  constructor(
    private modalCtrl: ModalController,
    public nav: NavController,
    public translate: TranslateService
  ) { }

  orderDetail: any;
  riderDetail: any;

  ngOnInit() {
  }

  cancel() {
    return this.modalCtrl.dismiss();
  }

  confirm() {
    return this.modalCtrl.dismiss();
  }

  textspliter(x: string) {
    return x.split(',');
  }

}
