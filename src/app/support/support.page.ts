import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';
import { Storage } from '@ionic/storage';
import { TranslateService } from '@ngx-translate/core';
import firebase from 'firebase';
import Swal from 'sweetalert2';
@Component({
  selector: 'app-support',
  templateUrl: './support.page.html',
  styleUrls: ['./support.page.scss'],
  standalone:false
})
export class SupportPage implements OnInit {
  constructor(private translate: TranslateService, private storage: Storage, private nav: NavController, private http: HttpClient) {
    // this.storage.create().then(() => {
      this.storage.get('lang').then(data => {

        if (data) {
          translate.use(data);
        } else {
          this.translate.setDefaultLang('en');
        }
      })
    // });
  }

  isModalOpen = false;
  modalTitle;
  onlyPaid = false;
  datas = [];
  isLoaded = false;
  paylaterDetails = {} as any;
  uid;
  topay = 0;
  ngOnInit() {

    firebase.auth().onAuthStateChanged(a => {
      this.uid = a['uid'];

      this.http.post('https://api.forcar.com.my:3000/getuserpaylater', { userid: a.uid }).subscribe(async res => {
        console.log(res)
        if (res['data']) {
          this.paylaterDetails = await res['data'];

          this.http.post('https://api.forcar.com.my:3000/readuserpaylater', { uid: a.uid }).subscribe(result => {
            let data = result['data'];
            this.datas = Object.values(data.sort((a, b) => {
              return a['date'] - b['date']
            }).reverse().reduce((outputObj, obj) => {

              if (outputObj[new Date(obj['date']).getFullYear()]) {
                outputObj[new Date(obj['date']).getFullYear()]['data'].push(obj)
              } else {
                outputObj[new Date(obj['date']).getFullYear()] = {
                  year: new Date(obj['date']).getFullYear(),
                  data: [obj]
                }
              }
              return outputObj;
            }, {})).reverse();

            this.topay = (data.filter(a => a.status != 'Paid').map(b => b['amount']).reduce((arr, val) => { return arr + val }, 0) / 100);
          })
        }
        this.isLoaded = true;
      })


    })

  }

  back() {
    this.nav.pop();
  }

  togglePaid() {
    this.onlyPaid = !this.onlyPaid;
  }

  openModal(isCurrent, title) {
    if (isCurrent) {
      this.isModalOpen = true;
      this.modalTitle = title;
    } else {
      this.isModalOpen = true;
      this.modalTitle = title;
    }
  }

  closeModal() {
    this.isModalOpen = false;
    this.modalTitle = '';
  }

  sendRequest() {
    Swal.fire({
      title: this.translate.instant('locale.Confirmation'),
      text: this.translate.instant('locale.Click confirm to send verification request'),
      heightAuto: false,
      showCancelButton: true,
      reverseButtons: true,
      cancelButtonText: this.translate.instant('button.Cancel'),
      confirmButtonText: this.translate.instant('button.Confirm'),
     
    }).then(res => {
      if (res.isConfirmed) {
        console.log(new Date().getTime())
        this.http.post('https://api.forcar.com.my:3000/requestuserpaylater', { uid: this.uid, date: new Date().getTime() }).subscribe(res => {
          console.log(res)
          if (res['success']) {
            Swal.fire({
              title: this.translate.instant('locale.Success'),
              text: this.translate.instant('locale.Pending verification'),
              heightAuto: false,
              icon: 'success',
              timer: 1000,
             
            })
            this.paylaterDetails['status'] = 'Pending';
          }
        })
      }
    })
  }
}
