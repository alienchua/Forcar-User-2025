import { Component, OnInit } from '@angular/core';
import { IonRouterOutlet, ModalController, NavController, ActionSheetController, Platform } from '@ionic/angular';
import Swal from 'sweetalert2';
import { Storage } from '@ionic/storage';
import { HttpClient } from '@angular/common/http';
import { TranslateService } from '@ngx-translate/core';
import { ActivatedRoute } from '@angular/router';
import { SelectorPage } from '../selector/selector.page';
import firebase from 'firebase';
@Component({
  selector: 'app-tab4',
  templateUrl: './tab4.page.html',
  styleUrls: ['./tab4.page.scss'],
  standalone:false
})
export class Tab4Page implements OnInit {

  constructor(
    public router: IonRouterOutlet,
    private nav: NavController,
    private http: HttpClient,
    private modalcontroller: ModalController,
    private actroute: ActivatedRoute,
    private storage: Storage,
    private translate: TranslateService,
    private platform: Platform,
    private actionSheetController: ActionSheetController,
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

  create = false
  addcars = { status: true } as any
  cars = [] as any
  categories = [] as any;
  userid;

  ngOnInit() {
    firebase.auth().onAuthStateChanged(async a => {
      if (a) {
        this.userid = await a.uid;
        this.refresh();
      } else {
        this.nav.navigateRoot('login', { animationDirection: 'back' });
      }
    })
  }

  refresh() {
    console.log(this.userid);

    this.http.post('https://api.forcar.com.my:3000/getusercar', { id: this.userid }).subscribe(b => {
      // console.log(f)
      this.cars = b['data']
      console.log(this.cars)
    })

    this.http.get('https://api.forcar.com.my:3000/getalltruecarcate').subscribe(b => {
      // console.log(f)
      this.categories = b['data']
      console.log(this.categories)
    })
  }

  edit = false;

  async option() {
    const actionSheet = await this.actionSheetController.create({
      buttons: [{
        text: 'Delete',
        icon: 'trash',
        handler: () => {
          this.edit = true;
        }
      },
      {
        text: 'Cancel',
        icon: 'close',
        role: 'cancel',
        handler: () => {
          console.log('Cancel clicked');
        }
      }]
    });

    await actionSheet.present();
  }

  onCreate() {
    this.create = true
  }

  closeCreate() {
    this.create = false
  }

  brandname = {} as any
  modelname = ''
  modellist = [] as any;
  modelname2 = ''

  async selector() {
    const modal = await this.modalcontroller.create({
      component: SelectorPage,
      componentProps: { array: this.categories }
    });
    await modal.present();
    const { data } = await modal.onWillDismiss();
    if (data) {
      console.log(data.value);
      this.brandname = data.value
      this.modellist = data.value.model || []
      // this.modellist.push('Others');
    }
  }

  async selector2() {
    const modal = await this.modalcontroller.create({
      component: SelectorPage,
      componentProps: { array: this.modellist }
    });
    await modal.present();
    const { data } = await modal.onWillDismiss();
    if (data) {
      console.log(data.value);
      this.modelname = data.value;
    }
  }

  // async selector3() {
  //   const modal = await this.modalController.create({
  //     component: Selector2Page,
  //     componentProps: { array: this.modellist }
  //   });
  //   await modal.present();
  //   const { data } = await modal.onWillDismiss();
  //   if (data) {
  //     console.log(data.value);
  //     this.modelname = data.value
  //   }
  // }

  addcar() {
    if (this.addcars['carplate'] && this.addcars['year'] && this.brandname && this.modelname) {

      Swal.fire({
        title: this.translate.instant('locale.Confirmation'),
        text: this.translate.instant('locale.Confirm create car?'),
        icon: 'success',
        showCancelButton: true,
        cancelButtonColor: '#ff0000',
        showConfirmButton: true,
        cancelButtonText: this.translate.instant('button.Cancel'),
        heightAuto: false,
        confirmButtonText: this.translate.instant('button.Confirm'),
        reverseButtons: true,
       
      }).then((a) => {
        if (a.isConfirmed) {

          let car = {
            userid: this.userid,
            model: this.modelname == 'Others' ? this.modelname2 : this.modelname,
            brand: this.brandname.car_category_id,
            color: this.addcars['color'],
            carplate: this.addcars['carplate'],
            year: this.addcars['year'],
            status: true,
            remark: this.addcars['remark'],
            date: new Date().getTime(),
          }
          // this.addcars['userid'] = this.userid
          // this.addcars['date'] = new Date().getTime()
          // this.addcars['year'] = parseInt(this.addcars['year'])
          // this.addcars['carplate'] = (this.addcars['carplate'].split(" ").join("")).toUpperCase()
          // this.addcars['date_insurance'] = (this.addcars.date_insurance ? new Date(this.addcars.date_insurance).getTime() : null);
          // this.addcars['date_road'] = (this.addcars.date_road ? new Date(this.addcars.date_road).getTime() : null);

          console.log(car);

          this.http.post('https://api.forcar.com.my:3000/insertcar', car).subscribe(f => {
            console.log(f)
            Swal.fire({
              icon: 'success',
              title: this.translate.instant('locale.Success'),
              text: this.translate.instant('locale.Added successfully!'),
              timer: 2000,
              heightAuto: false,
              confirmButtonText: this.translate.instant('button.Confirm'),
              reverseButtons: true,
             
            });

            this.closeCreate()
            this.refresh()
          })

        }
      })

    } else {
      Swal.fire({
        title: this.translate.instant('locale.Information Incomplete'),
        text: this.translate.instant('locale.Please fill in all required fields'),
        icon: 'error',
        timer: 5000,
        heightAuto: false,
        confirmButtonText: this.translate.instant('button.Confirm'),
        reverseButtons: true,
       
      });
    }
  }

  back() {
    this.router.canGoBack() ? this.nav.pop() : this.nav.navigateBack('tabs/tab1')
  }

  tocardetails(x) {
    this.nav.navigateForward('mycardetails?id=' + x.car_id)
  }

  lengthof(x) {
    return x ? Object.keys(x || {}).length : 0
  }

  delete(x) {
    let temp = {} as any;
    Swal.fire({
      title: this.translate.instant('locale.Confirmation'),
      text: this.translate.instant('locale.Delete your car information?'),
      icon: 'info',
      showCancelButton: true,
      cancelButtonText: this.translate.instant('button.Cancel'),
      heightAuto: false,
      confirmButtonText: this.translate.instant('button.Confirm'),
      reverseButtons: true,
     
    }).then(a => {
      if (a.isConfirmed) {
        temp = {
          car_id: x.car_id,
          status: false,
        }

        this.http.post('https://api.forcar.com.my:3000/updatecar', temp).subscribe(f => {
          Swal.fire({
            title: this.translate.instant('locale.Success'),
            text: this.translate.instant('locale.Delete Successfully'),
            icon: 'success',
            timer: 2000,
            heightAuto: false,
            confirmButtonText: this.translate.instant('button.Confirm'),
            reverseButtons: true,
           
          });

          this.refresh()
        })
      }
    })


  }

  widtherget() {
    return this.platform.width();
  }

  rounder(x) {
    return Math.floor(x);
  }

}
