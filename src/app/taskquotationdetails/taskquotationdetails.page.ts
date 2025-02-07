import { Storage } from '@ionic/storage';
import { HttpClient } from '@angular/common/http';
import { TranslateService } from '@ngx-translate/core';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { IonRouterOutlet, ModalController, NavController } from '@ionic/angular';
import Swal from 'sweetalert2';
import { SelectdatePage } from '../selectdate/selectdate.page';
import { SelecttimePage } from '../selecttime/selecttime.page';
import firebase from 'firebase';
import { SafariViewController } from '@awesome-cordova-plugins/safari-view-controller/ngx';

@Component({
  selector: 'app-taskquotationdetails',
  templateUrl: './taskquotationdetails.page.html',
  styleUrls: ['./taskquotationdetails.page.scss'],
  standalone: false
})
export class TaskquotationdetailsPage implements OnInit {

  constructor(
    public router: IonRouterOutlet,
    private nav: NavController,
    private actroute: ActivatedRoute,
    private http: HttpClient,
    private modal: ModalController,
    private storage: Storage,
    private safariViewController: SafariViewController,
    private translate: TranslateService,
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

  item = [] as any
  rejected = [] as any
  book = false
  datetime = {} as any
  getRemark = '';

  id
  viewinvoice = false;

  ngOnInit() {
    this.actroute.queryParams.subscribe(a => {
      this.id = a.id

      this.http.post('https://api.forcar.com.my:3000/selectquotations', { quotation_id: a.id }).subscribe(async a => {
        this.item = await a['data'];
        this.item.vendor_photo = JSON.parse(this.item.vendor_photo)[0]['name'];
      })

    })

  }

  async date() {
    const modal = await this.modal.create({
      component: SelectdatePage,
      // breakpoints: [0.55],
      // initialBreakpoint: 0.7,
      componentProps: { date: this.datetime.datetime }
    });
    await modal.present();
    const { data } = await modal.onWillDismiss();
    if (data) {
      this.datetime.datetime = data
    }
  }

  async time() {
    const modal = await this.modal.create({
      component: SelecttimePage,
      // breakpoints: [0.37],
      // initialBreakpoint: 0.5,
      componentProps: { time: this.datetime.datetime }
    });
    await modal.present();
    const { data } = await modal.onWillDismiss();
    if (data) {
      this.datetime.datetime = data
    }
  }

  get2Decimal(num) {
    return parseFloat(num).toFixed(2);
  }

  confirmAppointment() {

    let temp = {
      date: new Date().getTime(),
      appointment_date: new Date(this.datetime.datetime).getTime(),
      appointment_time: new Date(this.datetime.datetime).getTime(),
      status: 'Pending',
      vendorid: this.item.vendorid,
      userid: this.item.userid,
      car_color: this.item.car_color,
      car_modal: this.item.car_modal,
      car_plate: (this.item.car_plate || '').toUpperCase(),
      car_remark: this.item.car_remark,
      car_year: this.item.car_year,
      carid: this.item.car_id,
      remark: this.getRemark,
      products: JSON.stringify(this.item.products || []),
    }

    console.log(temp);

    if (this.datetime.datetime != null) {


      Swal.fire({
        title: this.translate.instant('locale.Book Appointment'),
        text: this.translate.instant('locale.Book an appointment with') + ' ' + this.item.vendor_name + ' ?',
        icon: 'info',
        showCancelButton: true,
        cancelButtonColor: '#ff0000',
        showConfirmButton: true,
        reverseButtons: true,
        heightAuto: false,
        confirmButtonText: this.translate.instant('button.Confirm'),
       
      }).then(a => {
        if (a.isConfirmed) {

          Swal.fire({
            title: this.translate.instant('locale.Success'),
            text: this.translate.instant('locale.Appointment Created'),
            icon: 'success',
            timer: 2000,
            heightAuto: false,
            confirmButtonText: this.translate.instant('button.Confirm'),
            reverseButtons: true,
           
          })

          let body2 = {
            title: this.translate.instant('locale.Appointment Requested'),
            body: this.translate.instant("locale.You've received one(1) appointment request"),
            path: 'appointmentlist?vendorid=' + this.item.vendorid + '&now=0&position=Admin', // TO ADD PATH
            topic: this.item['vendorid'],
          }
          this.http.post('https://api.forcar.com.my:3000/fcmAny', body2).subscribe(data2 => {
            console.log(data2);
          }, e => {
            console.log(e);
          });


          this.http.post('https://api.forcar.com.my:3000/insertappointment', temp).subscribe(a => {

            console.log(a)

            this.http.post('https://api.forcar.com.my:3000/checkvendoruser', {
              vendorid: this.item.vendorid, userid: this.item['userid'],
              name: this.item['user_name'], phone: this.item['user_contact'], date: new Date().getTime()
            }).subscribe(b => {

              firebase.database().ref('vendortrigger/' + this.item.vendorid).transaction(a => (a || 0) + 1);
              console.log(b);
              // this.nav.navigateRoot('tabs/tab1', { animationDirection: 'back' });
              this.back()
            })

          })

        }
      })

    } else {
      Swal.fire({
        icon: 'error',
        text: this.translate.instant('locale.Please select a date and time'),
        title: this.translate.instant('locale.Error'),
        timer: 2000,
        heightAuto: false,
        confirmButtonText: this.translate.instant('button.Confirm'),
        reverseButtons: true,
       
      })
    }

  }

  getsst() {
    return (this.item?.products || []).reduce((a, b) => a + ((b['sst'] ? (b['price'] * (this.item['sst'] / 100) ) : 0) * b['qty']), 0);
  }

  lengthof(x) {
    return x ? Object.keys(x).length : 0
  }

  // totalprice() {
  //   return this.item.price - this.item.offer
  // }


  getsubtotal() {
    return (this.item?.products || []).reduce((a, b) => a + ((b['price'] + (b['sst'] ? (b['price'] * (this.item['sst'] / 100) ) : 0)) * b['qty']), 0);
  }
  openbook() {
    this.book = true
    // this.datetime.datetime = new Date().toISOString();
  }

  closebook() {
    this.book = false
  }

  back() {
    this.router.canGoBack() ? this.nav.pop() : this.nav.navigateBack('tabs/tab1')
  }

  download() {
    // https://user.forcar.com.my
    // http://localhost:8100/
    let link = 'https://user.forcar.com.my/downloader?id=' + this.id + '&type=quo'
    this.safariViewController.isAvailable()
      .then((available: boolean) => {
        if (available) {
          this.safariViewController.show({
            url: link,
          }).subscribe((result: any) => {
            console.log('Done');
          },
            (error: any) => window.open(link)
          );
        } else {
          window.open(link)
        }
      }).catch(a => {
        window.open(link)
      });
  }

}
