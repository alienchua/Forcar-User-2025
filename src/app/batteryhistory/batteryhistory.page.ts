import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NavController, ModalController } from '@ionic/angular';
import { baseUrl } from 'src/environments/environment.prod';
import { TranslateService } from '@ngx-translate/core';
import { BatteryhistorydetailPage } from '../batteryhistorydetail/batteryhistorydetail.page';

@Component({
  selector: 'app-batteryhistory',
  templateUrl: './batteryhistory.page.html',
  styleUrls: ['./batteryhistory.page.scss'],
  standalone: false
})
export class BatteryhistoryPage implements OnInit {

  constructor(
    private http: HttpClient,
    private actR: ActivatedRoute,
    public nav: NavController,
    private modalCtrl: ModalController,
    public translate: TranslateService,
  ) { }

  taskList = [];
  ngOnInit() {
    this.actR.queryParams.subscribe(res => {
      this.http.post(baseUrl + 'readbatteryorderhistory', { uid: res.id }).subscribe({
        error: (err) => {
          console.log(err)
        },
        next: (res) => {
          this.taskList = res['data'];
        }
      })
    })
  }

  sorter(x: any) {
    return x.sort((a: any, b: any) => a['complete_time'] - b['complete_time']).reverse()
  }

  eightdater(x: any) {
    return (new Date(x).getFullYear().toString()) + ((new Date(x).getMonth() + 1 >= 10 ?
      (new Date(x).getMonth() + 1).toString() : "0" + (new Date(x).getMonth() + 1).toString()))
      + ((new Date(x).getDate() >= 10 ? (new Date(x).getDate()).toString() : "0" + (new Date(x).getDate()).toString()))
  }

  async openModal(x: any) {
    const modal = await this.modalCtrl.create({
      component: BatteryhistorydetailPage,
      componentProps: { orderDetail: x }
    });
    modal.present();

    const { data, role } = await modal.onWillDismiss();
  }

}
