import { Storage } from '@ionic/storage';
import { HttpClient } from '@angular/common/http';
import { TranslateService } from '@ngx-translate/core';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { IonRouterOutlet, ModalController, NavController } from '@ionic/angular';
import { SelectdatePage } from '../selectdate/selectdate.page';
import { SelecttimePage } from '../selecttime/selecttime.page';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-taskappointmentdetails',
  templateUrl: './taskappointmentdetails.page.html',
  styleUrls: ['./taskappointmentdetails.page.scss'],
  standalone: false
})
export class TaskappointmentdetailsPage implements OnInit {

  constructor(
    public router: IonRouterOutlet,
    private nav: NavController,
    private modal: ModalController,
    private actroute: ActivatedRoute,
    private http: HttpClient,
    private storage: Storage,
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

  edit = false
  item = [] as any
  vendor = [] as any
  services = [] as any
  selected = [] as any;
  cars = [] as any
  getCar = [] as any
  datetime = {} as any
  appoint_id = 0
  getRemark

  ngOnInit() {
    this.actroute.queryParams.subscribe(a => {

      this.appoint_id = a.id
      this.reload(this.appoint_id)


    })

  }

  reload(a) {
    this.http.post('https://api.forcar.com.my:3000/selectappointment', { appointment_id: a }).subscribe(f => {
      this.item = f['data'];
      console.log(this.item);

      this.getCar = this.item.car_plate || 'No Car'

      this.http.post('https://api.forcar.com.my:3000/getvendor', { id: this.item.vendorid }).subscribe(f => {
        this.vendor = f['data']
      })

      this.http.post('https://api.forcar.com.my:3000/getvendorservices', { vendorid: this.item.vendorid }).subscribe(q => {
        console.log(q)
        this.services = q['data']
        console.log(this.services)
        this.selected = []
        for (let i = 0; i < this.services.length; i++) {
          for (let j = 0; j < this.item.products.length; j++) {
            if (this.services[i].service_id == this.item.products[j].service_id) {
              this.selected.push(this.services[i])
            }
          }
        }
      })

      this.http.post('https://api.forcar.com.my:3000/getusercar', { id: this.item.userid }).subscribe(f => {
        this.cars = f['data']
        this.getCar = this.cars.filter(a => a.car_id == this.item.carid)[0] || 'No Car';
      })
      this.datetime.datetime = new Date(this.item.appointment_date).toISOString()

    })

  }

  lengthof(x) {
    return x ? Object.keys(x).length : 0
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

  updateAppointment() {

    let temp = {
      appointment_id: this.item.appointment_id,
      appointment_date: new Date(this.datetime.datetime).getTime(),
      appointment_time: new Date(this.datetime.datetime).getTime(),
      vendorid: this.vendor.id,
      userid: this.item.userid,
      car_color: this.getCar.color,
      car_modal: this.getCar.model,
      car_plate: (this.getCar.carplate || '').toUpperCase(),
      car_remark: this.getCar.remark,
      car_year: this.getCar.year,
      carid: this.getCar.car_id,
      remark: this.item.remark,
      products: JSON.stringify(this.selected || []),
    }

    console.log(temp);

    Swal.fire({
      title: this.translate.instant('locale.Make Appointment'),
      text: this.translate.instant('locale.Make an appointment with') + ' ' + this.vendor.workshop_name + ' ?',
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
          text: this.translate.instant('locale.Appointment Updated'),
          icon: 'success',
          timer: 2000,
          heightAuto: false,
          confirmButtonText: this.translate.instant('button.Confirm'),
          reverseButtons: true,
         
        })

        // let body2 = {
        //   title: "Appointment Requested",
        //   body: "You've received one(1) appointment request",
        //   path: 'appointmentlist?vendorid=' + this.vendor.id + '&now=0&position=Admin', // TO ADD PATH
        //   topic: this.vendor['id'],
        // }
        // this.http.post('https://api.forcar.com.my:3000/fcmAny', body2).subscribe(data2 => {
        //   console.log(data2);
        // }, e => {
        //   console.log(e);
        // });

        this.http.post('https://api.forcar.com.my:3000/updateappointment', temp).subscribe(a => {
          console.log(a)
          // this.http.post('https://api.forcar.com.my:3000/checkvendoruser', {
          //   vendorid: this.vendor.id, userid: this.user['id'],
          //   name: this.user['name'], phone: this.user['phone'], date: new Date().getTime()
          // }).subscribe(b => {

          //   firebase.database().ref('vendortrigger/' + this.vendor.id).transaction(a => (a || 0) + 1);
          //   console.log(b);
          // })

          this.reload(this.appoint_id)
          this.closeEdit()

        })

      }
    })
  }

  checkselect(x) {
    return this.lengthof(this.selected.filter(a => a['service_id'] == x.service_id)) ? true : false;
  }

  pushorpull(x) {
    this.checkselect(x) ? this.selected.splice(this.selected.findIndex(a => a['service_id'] == x.service_id), 1) : (this.selected.push(x));
  }

  selectCar(x) {
    this.getCar = x
  }

  onEdit() {
    this.edit = true
    this.datetime.datetime = new Date(this.item.appointment_date).toISOString();
  }

  closeEdit() {
    this.edit = false
    this.reload(this.appoint_id)
  }

  back() {
    this.router.canGoBack() ? this.nav.pop() : this.nav.navigateBack('tabs/tab1')
  }

}