import { Storage } from '@ionic/storage';
import { HttpClient } from '@angular/common/http';
import { TranslateService } from '@ngx-translate/core';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AlertController, IonRouterOutlet, ModalController, NavController } from '@ionic/angular';
import Swal from 'sweetalert2';
import { SelectorPage } from '../selector/selector.page';
import { Share } from '@capacitor/share';
import { SafariViewController } from '@awesome-cordova-plugins/safari-view-controller/ngx';

@Component({
  selector: 'app-mycardetails',
  templateUrl: './mycardetails.page.html',
  styleUrls: ['./mycardetails.page.scss'],
  standalone: false
})
export class MycardetailsPage implements OnInit {

  constructor(
    public router: IonRouterOutlet,
    public nav: NavController,
    private actroute: ActivatedRoute,
    private modalcontroller: ModalController,
    private http: HttpClient,
    private storage: Storage,
    private alertController: AlertController,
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

  car = [] as any
  check = [] as any
  checkin = [] as any
  categories = [] as any

  rating = 0;
  remark = '';
  selectrate;

  qr = false;
  rater = false;
  rater2 = false;
  update = false
  view = false
  pdfcollapse = true;
  slideOpts = {
    initialSlide: 1,
    speed: 400
  };

  statuss0 = {
    ["In House"]: 0,
    ["Process"]: 1,
    ["Complete"]: 2,
    ["Checkout"]: 3,
  }
  qrs = 'https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=';
  selectedrate = {} as any;

  find(x) {
    return this.categories[this.categories.findIndex(a => x == a['car_category_id'])]
  }

  ratingdetail(x) {
    if (x.rating) {
      this.rater2 = !this.rater2;
      this.selectedrate = x;
    }
  }

  rate() {
    if (this.rating) {
      Swal.fire({
        title: this.translate.instant('locale.Rate this service'),
        text: this.translate.instant('locale.Are you sure?'),
        icon: 'warning',
        showCancelButton: true,
        reverseButtons: true,
        heightAuto: false,
        cancelButtonText: this.translate.instant('button.Cancel'),
        confirmButtonText: this.translate.instant('button.Confirm'),
       
      }).then(a => {

        if (a.isConfirmed) {
          let body = {
            check_id: this.selectrate,
            rating: this.rating,
            rating_date: new Date().getTime(),
            feedback: this.remark
          }
          this.http.post('https://api.forcar.com.my:3000/updatecheckin', body).subscribe(a => {
            Swal.fire({
              title: this.translate.instant('locale.Rated Successfully!'),
              text: this.translate.instant('locale.Rated Successfully!'),
              icon: 'success',
              heightAuto: false,
              confirmButtonText: this.translate.instant('button.Confirm'),
              reverseButtons: true,
              timer: 5000,
             
            });
            this.rater = !this.rater
            this.dataer()
          })
        }
      });

    } else {
      Swal.fire({
        title: this.translate.instant('locale.Warning'),
        text: this.translate.instant('locale.Please at least select one(1) star to rate!'),
        heightAuto: false,
        confirmButtonText: this.translate.instant('button.Confirm'),
        reverseButtons: true,
        timer: 5000,
       
      });
    }
  }

  private format_date(dt: any) {
    var today = new Date(dt);
    let dd: any = today.getDate();
    let mm: any = today.getMonth() + 1;
    const yyyy = today.getFullYear();
    if (dd < 10) {
      dd = `0${dd}`;
    }
    if (mm < 10) {
      mm = `0${mm}`;
    }
    return `${yyyy}-${mm}-${dd}`;
  }

  async date(x, y, z) {

    const alert = await this.alertController.create({
      header: this.translate.instant('locale.Select Date'),
      subHeader: this.translate.instant('locale.' + x),
      buttons: [
        {
          text: this.translate.instant('button.Cancel'),
          role: 'cancel',
          handler: () => {
          },
        },
        {
          text: this.translate.instant('button.Confirm'),
          role: 'confirm',
          handler: (ans) => {

            Swal.fire({
              title: this.translate.instant('locale.Confirmation'),
              text: this.translate.instant('locale.Update your car information?'),
              icon: 'info',
              cancelButtonText: this.translate.instant('button.Cancel'),
              showCancelButton: true,
              heightAuto: false,
              confirmButtonText: this.translate.instant('button.Confirm'),
              reverseButtons: true,
             
            }).then(a => {
              if (a.isConfirmed) {
                this.http.post('https://api.forcar.com.my:3000/updatecar', {
                  car_id: this.car.car_id,
                  date_road: y == 'tax' ? new Date(ans.date).getTime() : new Date(this.car.date_road).getTime(),
                  date_insurance: y == 'insurance' ? new Date(ans.date).getTime() : new Date(this.car.date_insurance).getTime(),
                  next_service: y == 'service' ? new Date(ans.date).getTime() : new Date(this.car.next_service).getTime(),
                }).subscribe(f => {

                  (y == 'insurance' ? (this.car.date_insurance = new Date(ans.date).getTime()) : null);
                  (y == 'tax' ? (this.car.date_road = new Date(ans.date).getTime()) : null);
                  (y == 'service' ? (this.car.next_service = new Date(ans.date).getTime()) : null);
                  (y == 'warranty' ? (this.car.warranty = new Date(ans.date).getTime()) : null);

                  Swal.fire({
                    title: this.translate.instant('locale.Success'),
                    text: this.translate.instant('locale.Updated'),
                    icon: 'success',
                    timer: 2000,
                    heightAuto: false,
                    confirmButtonText: this.translate.instant('button.Confirm'),
                    reverseButtons: true,
                   
                  });
                })
              }
            })
          },
        },
      ],
      inputs: [
        {
          name: 'date',
          type: 'date',
          value: z ? this.format_date(z) : null,
          placeholder: y == 'warranty' ? this.translate.instant('locale.Select PDF') : this.translate.instant('locale.Select a date'),
        },
      ],
    });

    await alert.present();
  }

  isModalOpenFromCarToReadPDF = false;
  currentPDF;
  open(x) {
    this.isModalOpenFromCarToReadPDF = true;
    this.currentPDF = x;
    // window.open(x);
  }

  downloadPdf(x) {
    this.safariViewController.isAvailable()
      .then((available: boolean) => {
        if (available) {
          this.safariViewController.show({
            url: x,
            transition: 'curl',
            enterReaderModeIfAvailable: true,
          })
        } else {
          window.open(x);
        }
      }
      ).catch(a => {
        window.open(x);
      });
  }

  async clickshare(x) {
    await Share.share({
      title: x.name,
      url: x.link
    });
  }

  removePDF(x) {
    Swal.fire({
      icon: 'info',
      title: this.translate.instant('locale.Confirm delete?'),
     
      showCancelButton: true,
      reverseButtons: true,
      heightAuto: false,
      cancelButtonText: this.translate.instant('locale.Cancel'),
      confirmButtonText: this.translate.instant('locale.Delete')
    }).then(res => {
      if (res.isConfirmed) {
        this.isModalOpenFromCarToReadPDF = false;
        setTimeout(() => {
          let index = this.car?.pdf.findIndex(a => a == x)
          this.car?.pdf.splice(index, 1);
          this.http.post('https://api.forcar.com.my:3000/updatecar', {
            car_id: this.car.car_id,
            pdf: JSON.stringify(this.car.pdf)
          }).subscribe(f => {
            Swal.fire({
              title: this.translate.instant('locale.Success'),
              text: this.translate.instant('locale.Delete Successfully'),
              icon: 'success',
              timer: 2000,
              heightAuto: false,
              confirmButtonText: this.translate.instant('button.Confirm'),
              reverseButtons: true,
             
            });

          })
        }, 100);
      } else {
        Swal.close();
      }
    })
  }

  fileChange(event) {
    if (event.target.files && event.target.files[0]) {
      Swal.fire({
        text: this.translate.instant('locale.Please wait...'),
        title: this.translate.instant('locale.Processing'),
        heightAuto: false,
        showCloseButton: false,
        didOpen: () => {
          Swal.showLoading(null);
          this.toBase64(event.target.files[0]).then(data => {
            this.http.post('https://api.forcar.com.my:3000/uploadPDF', { base64: data }).subscribe((link) => {
              (this.car?.pdf ? this.car.pdf.push({ link: link['imageURL'], name: event.target.files[0].name }) : this.car.pdf = [{ link: link['imageURL'], name: event.target.files[0].name }])

              let temp = {
                car_id: this.car.car_id,
                pdf: JSON.stringify(this.car.pdf),
              }

              this.http.post('https://api.forcar.com.my:3000/updatecar', temp).subscribe(f => {
                Swal.fire({
                  title: this.translate.instant('locale.Success'),
                  text: this.translate.instant('locale.Updated'),
                  icon: 'success',
                  timer: 2000,
                  heightAuto: false,
                 
                  confirmButtonText: this.translate.instant('button.Confirm'),
                  reverseButtons: true,
                });

              }, err => {
                Swal.fire({
                  heightAuto: false,
                  title: 'Something went wrong',
                  icon: 'error',
                  // customClass: "forcarBtn"
                })
              })


            }, awe => {
              console.log(awe);
            })
          });
        },
       
      })

    } else {
      alert('This file is too large, ' + event.target.files[0].size / (10241024) + 'MB! (Please upload a file less than 8MB)');
    }
  }

  toBase64(blob) {
    const reader = new FileReader();
    return new Promise((res, rej) => {
      reader.readAsDataURL(blob);
      reader.onload = function () {
        res(reader.result);
      };
    });
  }

  lengthof(x) {
    return (x ? Object.keys(x).length : 0);
  }

  nearExpiry = false;

  dataer() {
    this.http.post('https://api.forcar.com.my:3000/getcar', { car_id: this.a['id'] }).subscribe(b => {
      this.car = b['data'];
      this.nearExpiry = this.expiryChecker(this.car['date_insurance']);

      this.http.get('https://api.forcar.com.my:3000/getalltruecarcate').subscribe(b => {
        this.categories = b['data']
        this.brandname = this.categories.filter(x => x.car_category_id == this.car.brand)[0]
        this.modellist = this.modellist.concat(this.categories.filter(x => x.car_category_id == this.car.brand)[0]?.model || [])
        // this.modelname = this.modellist.find(a => a == this.car.model) || 'Others';
        this.modelname2 = this.car.model;
        // this.categories.unshift({ name: 'Others', car_category_id: 'others', status: true, model: [] })
      })

      this.http.post('https://api.forcar.com.my:3000/selectcarcheckin', { carid: parseInt(b['data']['car_id']) }).subscribe(f => {
        this.check = f['data'][0];
        this.checkin = f['data'].slice(0,8);
      })
    })
  }

  a = [] as any;

  ngOnInit() {
    this.actroute.queryParams.subscribe(b => {
      this.a = b
      this.dataer();
    })

  }

  updater() {
    let temp = {} as any;
    if (this.car['color'] && this.car['carplate'] && this.car['year']) {

      Swal.fire({
        title: this.translate.instant('locale.Confirmation'),
        text: this.translate.instant('locale.Update your car information?'),
        icon: 'info',
        showCancelButton: true,
        cancelButtonText: this.translate.instant('button.Cancel'),
        heightAuto: false,
        confirmButtonText: this.translate.instant('button.Confirm'),
        reverseButtons: true,
       
      }).then(a => {
        if (a.isConfirmed) {
          this.car['year'] = parseInt(this.car['year']),
            temp = {
              car_id: this.car.car_id,
              carplate: (this.car['carplate'] || '').toUpperCase(),
              color: this.car.color,
              model: this.modelname == 'Others' ? this.modelname2 : this.modelname,
              brand: this.brandname.car_category_id,
              year: this.car.year,
              // date_road: new Date(this.car.date_road).getTime(),
              // date_insurance: new Date(this.car.date_insurance).getTime(),
            }

          this.http.post('https://api.forcar.com.my:3000/updatecar', temp).subscribe(f => {
            Swal.fire({
              title: this.translate.instant('locale.Success'),
              text: this.translate.instant('locale.Updated'),
              icon: 'success',
              timer: 2000,
              heightAuto: false,
              confirmButtonText: this.translate.instant('button.Confirm'),
              reverseButtons: true,
             
            });

            this.update = false
          })
        }
      })

    } else {

      Swal.fire({
        title: this.translate.instant('locale.Information Incomplete'),
        text: this.translate.instant('locale.Please fill in all required fields'),
        icon: 'error',
        timer: 3500,
        heightAuto: false,
        confirmButtonText: this.translate.instant('button.Confirm'),
        reverseButtons: true,
       
      });
    }
  }

  brandname = {} as any
  modelname = '';
  modellist = [] as any;
  modelname2 = '';

  async selector() {
    const modal = await this.modalcontroller.create({
      component: SelectorPage,
      componentProps: { array: this.categories }
    });
    await modal.present();
    const { data } = await modal.onWillDismiss();
    if (data) {
      this.brandname = data.value
      this.modellist = data.value.model || []
      // this.modellist.push('Others');
      if (this.modelname) this.modelname = '';
    }
  }

  async selector2() {
    const modal = await this.modalcontroller.create({
      component: SelectorPage,
      componentProps: { array: this.modellist, isbrand: true }
    });
    await modal.present();
    const { data } = await modal.onWillDismiss();
    if (data) {
      this.modelname = data.value;
    }
  }

  onCreate() {
    this.update = true
  }

  closeCreate() {
    this.update = false;
  }

  back() {
    this.router.canGoBack() ? this.nav.pop() : this.nav.navigateBack('tabs/tab1')
  }

  expiryChecker(x) {
    return (x - 7889400000) < Date.now();
  }

  toUpper() {
    this.car['carplate'] = this.car['carplate'].toUpperCase();
  }

}
