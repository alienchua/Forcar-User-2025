import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { NavController, ModalController, AlertController } from '@ionic/angular';
import { TranslateService } from '@ngx-translate/core';
import firebase from 'firebase';
import Swal from 'sweetalert2';
import { ActivatedRoute } from '@angular/router';
import swal from 'sweetalert';

@Component({
  selector: 'app-loan-bill',
  templateUrl: './loan-bill.page.html',
  styleUrls: ['./loan-bill.page.scss'],
  standalone: false
})
export class LoanBillPage implements OnInit {

  constructor(
    private nav: NavController,
    private translate: TranslateService,
    private http: HttpClient,
    private modalCtrl: ModalController,
    private actRoute: ActivatedRoute,
    private alertController: AlertController,
  ) { }

  user;
  tabs = '1'

  applications = [] as any;
  register = {} as any;
  orders = [] as any;

  toDetails(x) {
    this.nav.navigateForward('taskinvoicedetails?id=' + x.order_id)
  }

  lastrepayment = {} as any;

  dataer() {
    this.http.post('https://api.forcar.com.my:3000/readuserpreapproval', { uid: this.user }).subscribe(a => {
      this.register = a['data'];
    })

    this.http.post('https://api.forcar.com.my:3000/readuserapplication', { uid: this.user }).subscribe(a => {
      this.applications = a['data'].sort((a, b) => b.no - a.no)
      this.lastrepayment = this.applications.find(a => a.status == 'Approved')

      this.http.post('https://api.forcar.com.my:3000/getpreapprovallog', { no: this.lastrepayment?.no }).subscribe(a => {
        this.orders = a['data']
      })

    })
  }

  ngOnInit() {
    firebase.auth().onAuthStateChanged(res => {
      if (res.uid) {
        this.user = res.uid;
        this.dataer();
      }
    })
  }

  async repayment() {
    const alert = await this.alertController.create({
      header: 'Repayment',
      inputs: [
        {
          name: 'amount',
          type: 'number',
          placeholder: 'Amount',
          max: this.lastrepayment?.amount - (this.lastrepayment?.total_payment / 100)
        }],
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel',
          cssClass: 'secondary',
          handler: () => {
          }
        }, {
          text: 'Pay',
          handler: (data) => {
            if (data.amount > 0) {
              swal({
                title: 'Are you sure?',
                text: 'You are paying RM' + parseInt(data.amount).toFixed(2) + ' to this bill?',
                icon: 'warning',
                buttons: { Cancel: true, Confirm: true },
                dangerMode: true,
              }).then(ans => {
                if (ans == 'Confirm') {
                  let temp = {
                    approve_id: this.lastrepayment?.no,
                    amount: parseInt(data.amount) * 100,
                    uid: this.user,
                  }

                  this.http.post('https://api.forcar.com.my:3000/insertapprovallogs', temp).subscribe(f => {
                    swal({
                      title: 'Success',
                      text: 'Payment Success.',
                      icon: 'success',
                      buttons: [false],
                      timer: 2000,
                    })

                    this.dataer();
                  })
                }
              });
            }

          }
        }
      ]
    });
    await alert.present();
  }

  navto(x) {
    this.nav.navigateForward(x)
  }

  back() {
    this.nav.pop()
  }

}
