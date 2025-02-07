import { DatePipe } from '@angular/common';
import { Storage } from '@ionic/storage';
import { HttpClient } from '@angular/common/http';
import { TranslateService } from '@ngx-translate/core';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { IonRouterOutlet, ModalController, NavController } from '@ionic/angular';
import { SelectdatePage } from '../selectdate/selectdate.page';
import { SelecttimePage } from '../selecttime/selecttime.page';

@Component({
  selector: 'app-taskappointment',
  templateUrl: './taskappointment.page.html',
  styleUrls: ['./taskappointment.page.scss'],
  standalone:false
})
export class TaskappointmentPage implements OnInit {

  constructor(
    private nav: NavController,
    private modal: ModalController,
    private actRoute: ActivatedRoute,
    private http: HttpClient,
    public router: IonRouterOutlet,
    private datepipe: DatePipe,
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

  tab = 1;
  onrequest = false
  appointment = [] as any;
  datetime = [] as any;
  datestart = ''
  dateend = ''
  car = ['No Car', 'WWJ 1234', 'ABC 1234']
  getCar = 'No Car'

  request = [] as any
  upcoming = [] as any
  past = [] as any
  keyword = '';

  ngOnInit() {
    let today = new Date().getTime()

    this.actRoute.queryParams.subscribe(a => {
      this.http.post('https://api.forcar.com.my:3000/selectuserappointment', { userid: a['id'] }).subscribe(f => {
        console.log(f)
        this.request = f['data'].filter(a => a['status'] == "Pending").sort((a, b) => a.appointment_date - b.appointment_date)//  && this.date < a.appointment_date // request no need see time
        this.upcoming = f['data'].filter(a => a['status'] == "Complete" && a['appointment_date'] > today).sort((a, b) => a.appointment_date - b.appointment_date)//  && this.date < a.appointment_date // request no need see time
        this.past = f['data'].filter(a => (a['status'] == "Complete" && a['appointment_date'] < today) || (a['status'] == "Reject")).sort((a, b) => b.appointment_date - a.appointment_date)//  && this.date < a.appointment_date // request no need see time
        console.log(this.request, this.upcoming, this.past);
      })
    })

    this.datestart = new Date('02 Jan 2022').toISOString();
    this.dateend = new Date(this.datepipe.transform(new Date().setDate(new Date().getDate() + 5), 'dd MMM yyyy')).toISOString();
  }

  async datestartfilter() {
    const modal = await this.modal.create({
      component: SelectdatePage,
      // breakpoints: [0.55],
      // initialBreakpoint: 0.7,
      componentProps: { date: this.datestart }
    });
    await modal.present();
    const { data } = await modal.onWillDismiss();
    if (data) {
      this.datestart = data
    }
  }

  async dateendfilter() {
    const modal = await this.modal.create({
      component: SelectdatePage,
      // breakpoints: [0.55],
      // initialBreakpoint: 0.7,
      componentProps: { date: this.dateend }
    });
    await modal.present();
    const { data } = await modal.onWillDismiss();
    if (data) {
      this.dateend = data
    }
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

  selectCar(x) {
    this.getCar = x
  }

  checkselect(x) {
    return this.lengthof(this.car.filter(a => a == x.service_id)) ? true : false;
  }

  lengthof(x) {
    return x ? Object.keys(x).length : 0
  }

  onRequest() {
    this.onrequest = true
    this.datetime.datetime = new Date().toISOString();
  }

  closeRequest() {
    this.onrequest = false
  }

  appointmentDetails(x) {
    this.nav.navigateForward('taskappointmentdetails?id=' + x.appointment_id)
  }

  appointmentPastDetails(x) {
    this.nav.navigateForward('taskappointmentpastdetails?id=' + x.appointment_id + '&qtid=' + x.quotationid)
  }

  back() {
    this.router.canGoBack() ? this.nav.pop() : this.nav.navigateBack('tabs/tab1')
  }

  filterer(x) {
    return (x || []).filter(a => ((a['user_name'] || '') + (a['car_plate'] || '')).toLowerCase().includes(this.keyword.toLowerCase())).filter(a => (
      (new Date(a['date']) >= new Date(new Date(this.datestart).getTime() - 57600000) && new Date(a['date']) <= new Date(new Date(this.dateend).getTime() + 28800000))
    ))
  }
}