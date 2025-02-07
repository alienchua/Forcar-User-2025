import { Storage } from '@ionic/storage';
import { HttpClient } from '@angular/common/http';
import { TranslateService } from '@ngx-translate/core';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { IonRouterOutlet, NavController } from '@ionic/angular';

import Swal from 'sweetalert2';

@Component({
  selector: 'app-taskquotationrequested',
  templateUrl: './taskquotationrequested.page.html',
  styleUrls: ['./taskquotationrequested.page.scss'],
  standalone: false
})
export class TaskquotationrequestedPage implements OnInit {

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

  item = [] as any
  uploadphoto = [] as any;
  ngOnInit() {
    this.actroute.queryParams.subscribe(a => {

      this.http.post('https://api.forcar.com.my:3000/getrequest', { request_id: a.id }).subscribe(b => {
        console.log(b['data']);
        this.item = b['data'][0]
      })

    })

  }

  lengthof(x) {
    return x ? Object.keys(x).length : 0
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

    }).then(a => {
      // if (a.isConfirmed) {

      //   let temp = {
      //     date: new Date().getTime(),
      //     appointment_date: new Date(this.date).getTime(),
      //     appointment_time: new Date(this.date).getTime(),
      //     status: 'Pending',
      //     vendorid: this.vendorid,
      //     userid: firebase.auth().currentUser.uid,
      //     car_color: this.carer.color,
      //     car_modal: this.carer.model,
      //     car_plate: (this.carer.carplate || '').toUpperCase(),
      //     car_remark: this.carer.remark,
      //     car_year: this.carer.year,
      //     carid: this.carer.car_id,
      //     remark: this.quotations.remark,
      //     // products: JSON.stringify(this.selecteder.filter(a => a)),
      //     products: JSON.stringify(this.selecteder || []),
      //     quotationid: this.quotations.quotation_id,
      //   }

      //   Swal.fire({
      //     title: 'Book Appointment',
      //     text: 'Appointment Booked Successfully?',
      //     icon: 'success',
      //     showConfirmButton: true,
      //     heightAuto: false,
      //   })

      //   console.log(temp);

      //   // if (this.vendor['fcm']) { // fcm to vendors
      //   let body2 = {
      //     title: "Appointment Requested",
      //     body: "You've received one(1) appointment request",
      //     path: 'appointmentlist?vendorid=' + this.vendor.id + '&now=0&position=Admin', // TO ADD PATH
      //     topic: this.vendor['id'],
      //   }
      //   this.http.post('https://api.forcar.com.my:3000/fcmAny', body2).subscribe(data2 => {
      //     console.log(data2);
      //   }, e => {
      //     console.log(e);
      //   });
      //   // }


      //   this.http.post('https://api.forcar.com.my:3000/insertappointment', temp).subscribe(a => {

      //     console.log(a)

      //     this.http.post('https://api.forcar.com.my:3000/checkvendoruser', {
      //       vendorid: this.vendorid,
      //       userid: firebase.auth().currentUser.uid,
      //       name: this.user['name'],
      //       phone: this.user['phone'],
      //       date: new Date().getTime()

      //     }).subscribe(b => {


      //       firebase.database().ref('vendortrigger/' + this.vendorid).transaction(a => (a || 0) + 1);
      //       console.log(b);
      //       this.nav.navigateRoot('tabs/tab1', { animationDirection: 'back' });

      //     })
      //     // checkvendoruser


      //   })

      //   // this.completer = true;
      // }
    })
  }

  back() {
    this.router.canGoBack() ? this.nav.pop() : this.nav.navigateBack('tabs/tab1')
  }

}
