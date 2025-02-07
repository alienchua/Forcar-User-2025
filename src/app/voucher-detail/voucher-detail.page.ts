import { Component, OnInit } from '@angular/core';
import { NavController, ModalController } from '@ionic/angular';
import { ActivatedRoute } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import Swal from 'sweetalert2';
import { Storage } from '@ionic/storage';
import { TranslateService } from '@ngx-translate/core';
@Component({
  selector: 'app-voucher-detail',
  templateUrl: './voucher-detail.page.html',
  styleUrls: ['./voucher-detail.page.scss'],
  standalone: false
})
export class VoucherDetailPage implements OnInit {

  constructor(private nav: NavController, private actRoute: ActivatedRoute, public modal: ModalController, private http: HttpClient,
    private translate: TranslateService,

    private storage: Storage
  ) {
    // this.storage.create().then(() => {
      this.storage.get('lang').then(data => {
        
        if (data) {
          translate.use(data);
        }else{
          this.translate.setDefaultLang('en');
        }
      })
    // });
   }

  product = [] as any;
  today = new Date().getTime();
  no;

  ngOnInit() {
    this.actRoute.queryParams.subscribe(a => {
      this.http.post('https://api.forcar.com.my:3000/getvoucherdetail', { no: a.no }).subscribe(f => {
        this.product = f['data']
      })
    })
  }

  lengthof(x) {
    return x ? Object.keys(x).length : 0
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

  back() {
    this.nav.pop()
  }

}
