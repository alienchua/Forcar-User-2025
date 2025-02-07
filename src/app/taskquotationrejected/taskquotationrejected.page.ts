import { Storage } from '@ionic/storage';
import { HttpClient } from '@angular/common/http';
import { TranslateService } from '@ngx-translate/core';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { IonRouterOutlet, NavController } from '@ionic/angular';

import Swal from 'sweetalert2';

@Component({
  selector: 'app-taskquotationrejected',
  templateUrl: './taskquotationrejected.page.html',
  styleUrls: ['./taskquotationrejected.page.scss'],
  standalone: false
})
export class TaskquotationrejectedPage implements OnInit {

  constructor(
    public router: IonRouterOutlet, private nav: NavController,
    private actroute: ActivatedRoute,
    private http: HttpClient,
    private storage: Storage,
    private translate: TranslateService,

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

  item = [] as any;

  ngOnInit() {
    this.actroute.queryParams.subscribe(a => {

      this.http.post('https://api.forcar.com.my:3000/selectquotations', { quotation_id: a.id }).subscribe(a => {
        this.item = a['data'];
      })
    })

  }

  totalprice() {
    return this.item.price - this.item.offer
  }

  bookAppointment() {

    Swal.fire({
      title: this.translate.instant('locale.Confirmation'),
      text: this.translate.instant('locale.Confirm get appointment?'),
      icon: 'info',
      showCancelButton: true,
      showConfirmButton: true,
      cancelButtonText: this.translate.instant('button.Cancel'),
      heightAuto: false,
      confirmButtonText: this.translate.instant('button.Confirm'),
      reverseButtons: true,
     
    })
  }

  back() {
    this.router.canGoBack() ? this.nav.pop() : this.nav.navigateBack('tabs/tab1')
  }

}
