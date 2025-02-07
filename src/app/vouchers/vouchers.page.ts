import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { IonRouterOutlet, NavController } from '@ionic/angular';
import firebase from 'firebase';
import Swal from 'sweetalert2';
import { Storage } from '@ionic/storage';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-vouchers',
  templateUrl: './vouchers.page.html',
  styleUrls: ['./vouchers.page.scss'],
  standalone: false
})
export class VouchersPage implements OnInit {

  constructor(
    private nav: NavController,
    public router: IonRouterOutlet,
    private http: HttpClient,
    private translate: TranslateService,

    private storage: Storage
  ) {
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
  select = '0';
  keyword = '';
  vouchers = [] as any;
  vouchersx = [] as any;
  datenow = Date.now();
  ngOnInit() {
    firebase.auth().onAuthStateChanged(a => {
      if (a) {
        this.http.post('https://api.forcar.com.my:3000/getuservoucher', { id: a.uid }).subscribe(f => {
          this.vouchers = f['data'].filter(a => (a.qty - a.count_used) > 0 && a.expire_date > new Date().getTime())
          let temp = f['data'].filter(a => (a.qty - a.count_used) > 0 && a.expire_date < new Date().getTime())
          this.vouchersx = f['data'].filter(a => (a.qty - a.count_used) < 1)
          for (let i = 0; i < temp.length; i++) {
            this.vouchersx.push(temp[i])
          }
        })
      }
    })

  }

  reminder(x) {
    const Toast = Swal.mixin({
      toast: true,
      position: 'top',
      showConfirmButton: false,
      timer: 1500,
      timerProgressBar: true,
    })
    Toast.fire({
      icon: 'info',
      title: x
    })
  }

  search(x) {
    return x.filter(a => a.name.toLowerCase().includes(this.keyword.toLowerCase()))
  }

  detail(x) {
    this.nav.navigateForward('voucher-detail?no=' + x)
  }

  back() {
    this.router.canGoBack() ? this.nav.pop() : this.nav.navigateBack('tabs/tab1')
  }

}
