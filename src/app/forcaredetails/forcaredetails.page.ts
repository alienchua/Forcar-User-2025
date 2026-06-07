import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { IonRouterOutlet, ModalController, NavController } from '@ionic/angular';
import { SelectdatePage } from '../selectdate/selectdate.page';
import { SelecttimePage } from '../selecttime/selecttime.page';
import { Geolocation } from '@capacitor/geolocation';
import * as promiseAny from 'promise-any';
import * as EXIF from 'exif-js'
import { BentoService } from '../bento.service';
import { SafariViewController } from '@awesome-cordova-plugins/safari-view-controller/ngx';
import { CallNumber } from '@awesome-cordova-plugins/call-number/ngx';
import { Storage } from '@ionic/storage';
import { HttpClient } from '@angular/common/http';
import { TranslateService } from '@ngx-translate/core';
import Swal from 'sweetalert2';
import firebase from 'firebase';

@Component({
  selector: 'app-forcaredetails',
  templateUrl: './forcaredetails.page.html',
  styleUrls: ['./forcaredetails.page.scss'],
  standalone: false
})
export class ForcaredetailsPage implements OnInit {

  constructor(
    private nav: NavController,
    private modal: ModalController,
    private actroute: ActivatedRoute,
    private bento: BentoService,
    private safariViewController: SafariViewController,
    private http: HttpClient,
    private callNumber: CallNumber,
    public router: IonRouterOutlet,
    private storage: Storage,
    private translate: TranslateService,
  ) {
    // this.storage.create().then(() => {
    this.storage.get('lang').then(data => {

      this.langSvc = data;
      if (data) {
        translate.use(data);
      } else {
        this.translate.setDefaultLang('en');
      }
    })
    // });
  }

  makeappointment = false
  requestservice = false

  cars = []
  getCar = [] as any
  vendor = [] as any
  user = [] as any
  uploadphoto = [] as any
  photo = [] as any

  distancer = { latitude: 0, longitude: 0 } as any;
  services = [] as any
  selected = [] as any;
  saved = [] as any;
  datetime = {} as any
  logs = [] as any;
  quotationset = {}
  id = ''
  id2 = ''
  getRemark = ''
  operationHour = [
    { date: 'Sunday', start_time: 'CLOSED', end_time: 'CLOSED' },
    { date: 'Monday', start_time: '9:00 AM', end_time: '6:00 PM' },
    { date: 'Tuesday', start_time: '9:00 AM', end_time: '6:00 PM' },
    { date: 'Wednesday', start_time: '9:00 AM', end_time: '6:00 PM' },
    { date: 'Thursday', start_time: '9:00 AM', end_time: '6:00 PM' },
    { date: 'Friday', start_time: '9:00 AM', end_time: '6:00 PM' },
    { date: 'Saturday', start_time: '9:00 AM', end_time: '6:00 PM' }
  ]

  daysort = ['Monday' , 'Tuesday', 'Wednesday', 'Thursday' , 'Friday' , 'Saturday', 'Sunday']

  operationHours = []

  langSvc;

  availableServices = [];
  ngOnInit() {

    console.log('test')
    this.datetime.datetime = new Date().toISOString();

    this.bento.getTriggerer().subscribe(a => {
      Geolocation.checkPermissions().then(res => {
        if (res.coarseLocation != 'granted' || res.location != 'granted') {
          Geolocation.requestPermissions();
          this.distancer = { latitude: 0, longitude: 0 }
        } else {
          Geolocation.getCurrentPosition().then(located => {
            this.distancer = located.coords;
          })
        }
      })
    })

    firebase.auth().onAuthStateChanged(s => {
      if (s) {

        this.id = s.uid
        this.http.post('https://api.forcar.com.my:3000/getuser', { id: s.uid }).subscribe(f => {
          this.user = f['data'];
          this.saved = f['data']['saved'] || [];

        })

        this.http.post('https://api.forcar.com.my:3000/getusercar', { id: s.uid }).subscribe(f => {
          this.getCar = 'No Car';
          this.cars = f['data'];
        })

      }
    })

    this.actroute.queryParams.subscribe(s => {
      this.id2 = s.id;

      this.http.post('https://api.forcar.com.my:3000/getvendor2', {
        id: s.id,
        userid : this.id
      }).subscribe(f => {
        this.vendor = f['data'];
        console.log(this.vendor)

        // this.operationHours = Object.entries(this.vendor['operation_hours']) 
        
        if (this.vendor['services'] != null) {

          if (!this.availableServices.length) {
            firebase.database().ref('/services').once('value', async data => {
              // <<<<<<< 12july
              //               this.availableServices = await Object.values(data.val());
              // =======
              this.availableServices = Object.values(await data.val());
              // >>>>>>> main
              this.services = this.availableServices.filter(a => {
                return this.vendor['services'].includes(a.id)
              });
            })
          } else {
            this.services = this.availableServices.filter(a => {
              return this.vendor['services'].includes(a.id)
            }) || [];
          }


        }
      })

      this.http.post('https://api.forcar.com.my:3000/getrating', { id: s.id }).subscribe(q => {
        this.logs = q['data'].sort(a => a['feedback']);
      })


    })

  }

  parser(x) {
    return x ? JSON.parse(x) : []
  }

  arrayer(x) {
    let arr = new Array(x);
    return arr;
  }

  whatsapp() {
    // let holder = JSON.parse(JSON.stringify(x)).substring(0, 4) == "http" ? x : "https://" + x
    let holder = 'https://wa.me/+60147360014?text=I would like to know more service about this merchant (' + this.vendor.workshop_name + ')'
    // + this.vendor.phone;
    this.safariViewController.isAvailable()
      .then((available: boolean) => {
        if (available) {
          this.safariViewController.show({
            url: holder,
            transition: 'curl',
            enterReaderModeIfAvailable: true,
          })
            .subscribe((result: any) => {
              if (result.event === 'opened') console.log('Opened');
              else if (result.event === 'loaded') console.log('Loaded');
              else if (result.event === 'closed') console.log('Closed');
            },
              (error: any) => window.open(holder)
            );
        } else {
          window.open(holder);
        }
      }
      ).catch(a => {
        window.open(holder);
      });
  }

  rating_counter(x) {
    return ((eval('this.vendor.star' + x) / this.vendor.rating_count) * 100)
  }






  favornow() {
    this.favorcheck() ? this.saved.splice(this.saved.findIndex(a => a == this.vendor.id), 1) : this.saved.push(this.vendor.id)
    this.http.post('https://api.forcar.com.my:3000/updateuser', { id: this.id, saved: JSON.stringify(this.saved || []) }).subscribe(f => {
      // Swal.fire({
      //   title: this.translate.instant('locale.Success'),
      //   text: this.favorcheck() ? this.translate.instant('locale.Favourite Added') : this.translate.instant('locale.Favourite Removed'),
      //   icon: 'success',
      //   timer: 2500,
      //   heightAuto: false,
      //   confirmButtonText: this.translate.instant('button.Confirm'),
      //   reverseButtons: true,
      //  
      // });
      this.bento.publishTriggerer({ OK: true })
    })
  }

  favorcheck() {
    return (this.saved || []).some(a => a == this.vendor.id)
  }

  maper() {
    let holder = JSON.parse(JSON.stringify(this.vendor.gps)).substring(0, 4) == "http" ? this.vendor.gps : "https://" + this.vendor.gps
    this.safariViewController.isAvailable()
      .then((available: boolean) => {
        if (available) {
          this.safariViewController.show({
            url: holder,
            transition: 'curl',
            enterReaderModeIfAvailable: true,
          })
            .subscribe((result: any) => {
              if (result.event === 'opened') console.log('Opened');
              else if (result.event === 'loaded') console.log('Loaded');
              else if (result.event === 'closed') console.log('Closed');
            },
              (error: any) => window.open(holder)
            );
        } else {
          window.open(holder);
        }
      }
      ).catch(a => {
        window.open(holder);
      });
  }

  caller() {
    this.callNumber.callNumber(
      // this.vendor.phone
      '+60147360014'
      , true)
      .then(res => console.log('Launched dialer!', res))
      .catch(err => console.log('Error launching dialer', err));
  }

  checkselect(x) {
    return this.lengthof(this.selected.filter(a => a['id'] == x.id)) ? true : false;
  }

  pushorpull(x, i) {
    this.checkselect(x) ? this.selected.splice(this.selected.findIndex(a => a['id'] == x.id), 1) : (this.selected.push(x));

  }

  selectCar(x) {
    this.getCar = x
  }

  requestService() {
    this.requestservice = true
    this.datetime.datetime = new Date().toISOString();
    this.getCar = 'No Car'
    this.selected = []
  }

  closeService() {
    this.requestservice = false
  }

  // makeAppointment() {
  //   this.makeappointment = true
  //   this.datetime.datetime = new Date().toISOString();
  //   this.getCar = 'No Car'
  //   this.selected = []
  // }

  // closeAppointment() {
  //   this.makeappointment = false
  // }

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

  returndate(x) {
    return new Date((x)).getTime();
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

  calcdis(x1, y1, x2, y2) {
    x1 = this.distancer.latitude
    y1 = this.distancer.longitude

    if (x2 && y2) {
      if ((Math.sqrt((y2 - y1) * (y2 - y1) + (x2 - x1) * (x2 - x1)) * 111 * 1000) < 1000) {
        return Math.round((Math.sqrt((y2 - y1) * (y2 - y1) + (x2 - x1) * (x2 - x1)) * 111 * 1000 / 50) * 50).toString() + ' m';
      }
      else if ((Math.sqrt((y2 - y1) * (y2 - y1) + (x2 - x1) * (x2 - x1)) * 111 * 1000) >= 1000 &&
        (Math.sqrt((y2 - y1) * (y2 - y1) + (x2 - x1) * (x2 - x1)) * 111 * 1000) < 100000) {
        return ((Math.sqrt((y2 - y1) * (y2 - y1) + (x2 - x1) * (x2 - x1)) * 111 * 1000) / 1000).toFixed(1) + ' km';
      } else {
        // console.log(((Math.sqrt((y2 - y1) * (y2 - y1) + (x2 - x1) * (x2 - x1)) * 111 * 1000) / 1000).toFixed(1) + 'km');
        return '>100 km';
      }
    } else {
      return 'N/A';
    }

  }

  calcdis2(x1, y1, x2, y2) {
    x1 = this.distancer.latitude
    y1 = this.distancer.longitude

    // if ((Math.sqrt((y2 - y1) * (y2 - y1) + (x2 - x1) * (x2 - x1)) * 111 * 1000) < 1000) {
    //   return Math.round((Math.sqrt((y2 - y1) * (y2 - y1) + (x2 - x1) * (x2 - x1)) * 111 * 1000 / 50) * 50);
    // }
    // else if ((Math.sqrt((y2 - y1) * (y2 - y1) + (x2 - x1) * (x2 - x1)) * 111 * 1000) >= 1000 &&
    //   (Math.sqrt((y2 - y1) * (y2 - y1) + (x2 - x1) * (x2 - x1)) * 111 * 1000) < 100000) {
    return ((Math.sqrt((y2 - y1) * (y2 - y1) + (x2 - x1) * (x2 - x1)) * 111 * 1000) / 1000);
    // } else {
    //   // console.log(((Math.sqrt((y2 - y1) * (y2 - y1) + (x2 - x1) * (x2 - x1)) * 111 * 1000) / 1000).toFixed(1) + 'km');
    //   return 99999;
    // }
  }

  confirmAppointment() {

    if (this.getCar['car_id']) {

      let temp = {
        date: new Date().getTime(),
        appointment_date: new Date(this.datetime.datetime).getTime(),
        appointment_time: new Date(this.datetime.datetime).getTime(),
        status: 'Pending',
        vendorid: this.vendor.id,
        userid: firebase.auth().currentUser.uid,
        car_color: this.getCar.color,
        car_modal: this.getCar.model,
        car_plate: (this.getCar.carplate || '').toUpperCase(),
        car_remark: this.getCar.remark,
        car_year: this.getCar.year,
        carid: this.getCar.car_id,
        remark: this.getRemark,
        products: JSON.stringify(this.selected.map(a => a['en']) || []),
      }


      Swal.fire({
        title: this.translate.instant('locale.Make Appointment'),
        text: this.translate.instant('locale.Make an appointment with') + ' ' + this.vendor.workshop_name + '?',
        icon: 'info',
        showCancelButton: true,
        cancelButtonColor: '#ff0000',
        showConfirmButton: true,
        reverseButtons: true,
        heightAuto: false,
        cancelButtonText: this.translate.instant('button.Cancel'),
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
            body: this.translate.instant("locale.You have received one (1) appointment request"),
            path: 'appointmentlist?vendorid=' + this.vendor.id + '&now=0&position=Admin', // TO ADD PATH
            topic: this.vendor['id'],
          }
          this.http.post('https://api.forcar.com.my:3000/fcmAny', body2).subscribe(data2 => {
            console.log(data2);
          }, e => {
            console.log(e);
          });

          this.http.post('https://api.forcar.com.my:3000/insertappointment2', temp).subscribe(a => {

            console.log(a)

            this.http.post('https://api.forcar.com.my:3000/checkvendoruser', {
              vendorid: this.vendor.id, userid: this.user['id'],
              name: this.user['name'], phone: this.user['phone'], date: new Date().getTime()
            }).subscribe(b => {

              firebase.database().ref('vendortrigger/' + this.vendor.id).transaction(a => (a || 0) + 1);
              console.log(b);
              // this.nav.navigateRoot('tabs/tab1', { animationDirection: 'back' });
              // this.closeAppointment()
              this.makeappointment = !this.makeappointment
            })


          })

        }
      })
    } else {
      Swal.fire({
        icon: 'error',
        text: this.translate.instant('locale.Please select a car to proceed'),
        title: this.translate.instant('locale.Cars Needed'),
        timer: 2500,
        heightAuto: false,
        confirmButtonText: this.translate.instant('button.Confirm'),
        reverseButtons: true,
       
      })
    }


  }



  confirmService() {

    // if (this.selected.length > 0) {
    if (this.lengthof(this.uploadphoto.filter(a => a.name == "https://c.tenor.com/28DFFVtvNqYAAAAC/loading.gif")) > 0) {
      Swal.fire({
        icon: 'error',
        text: this.translate.instant('locale.Please wait while the photo is being uploaded'),
        title: this.translate.instant('locale.Error'),
        timer: 2000,
        heightAuto: false,
        confirmButtonText: this.translate.instant('button.Confirm'),
        reverseButtons: true,
       
      })
    } else {
      if (this.getCar['car_id']) {
        let temp = this.selected.map(a => a['en']);

        // this.selected.filter((a, i) => a ? temp.push({
        //   name: this.services[i].name, price: this.services[i].b2c_price,
        //   product_id: this.services[i].product_id
        // }) : null)
        this.quotationset['car_color'] = this.getCar['color']
        this.quotationset['car_modal'] = this.getCar['model']
        this.quotationset['car_plate'] = this.getCar['carplate']
        this.quotationset['car_remark'] = this.getCar['remark'] || ''
        this.quotationset['car_year'] = this.getCar['year'] || 0
        this.quotationset['carid'] = this.getCar['car_id']
        this.quotationset['service'] = JSON.stringify(temp || [])
        this.quotationset['photo'] = JSON.stringify(this.uploadphoto || [])
        this.quotationset['vendorid'] = this.vendor['id']
        this.quotationset['userid'] = this.user['id']
        this.quotationset['status'] = 'Pending'
        this.quotationset['buyer_name'] = this.user['name']
        this.quotationset['buyer_contact'] = this.user['phone']
        this.quotationset['date'] = new Date().getTime();

        let body2 = {
          title: "Service Requested",
          body: "You've received one(1) service request",
          path: 'request-list?position=Admin',  // TO ADD PATH
          topic: this.vendor['id'],
        }

        Swal.fire({
          title: this.translate.instant('locale.Request Services'),
          text: this.translate.instant('locale.Request a quotation with') + ' ' + this.vendor.workshop_name + ' ?',
          icon: 'info',
         
          showCancelButton: true,
          cancelButtonColor: '#ff0000',
          showConfirmButton: true,
          reverseButtons: true,
          heightAuto: false,
          cancelButtonText: this.translate.instant('button.Cancel'),
          confirmButtonText: this.translate.instant('button.Confirm'),
        }).then(a => {
          if (a.isConfirmed) {
            this.http.post('https://api.forcar.com.my:3000/fcmAny', body2).subscribe(data2 => {
              console.log(data2);
            }, e => {
              console.log(e);
            });

            this.http.post('https://api.forcar.com.my:3000/insertrequest', this.quotationset).subscribe(f => {

              this.http.post('https://api.forcar.com.my:3000/checkvendoruser', {
                vendorid: this.vendor.id, userid: this.user.id, name: this.user['name'], phone: this.user['phone'], date: new Date().getTime()
              }).subscribe(b => {

                firebase.database().ref('vendortrigger/' + this.id).transaction(a => (a || 0) + 1);

                Swal.fire({
                  icon: 'success',
                  title: this.translate.instant('locale.Success'),
                  text: this.translate.instant('locale.Your request has been successfully sent to the workshop'),
                  timer: 5000,
                  heightAuto: false,
                  confirmButtonText: this.translate.instant('button.Confirm'),
                  reverseButtons: true,
                 
                });

                this.closeService()

              })
            })

          }
        })

      } else {
        Swal.fire({
          icon: 'error',
          text: this.translate.instant('locale.Please select a car to proceed'),
          title: this.translate.instant('locale.Cars Needed'),
          timer: 2500,
          heightAuto: false,
          confirmButtonText: this.translate.instant('button.Confirm'),
          reverseButtons: true,
         
        })
      }

    }

  }

  imagectype;
  imagec;
  base64img;

  fileChange(event, maxsize) {
    if (event.target.files && event.target.files[0] && event.target.files[0].size < (10485768)) {
      this.imagectype = event.target.files[0].type;
      EXIF.getData(event.target.files[0], () => {
        console.log(event.target.files[0]);
        console.log(event.target.files[0].exifdata.Orientation);
        const orientation = EXIF.getTag(this, 'Orientation');
        const can = document.createElement('canvas');
        const ctx = can.getContext('2d');
        const thisImage = new Image;

        const maxW = maxsize;
        const maxH = maxsize;
        thisImage.onload = (a) => {

          // console.log(a);
          const iw = thisImage.width;
          const ih = thisImage.height;
          const scale = Math.min((maxW / iw), (maxH / ih));
          const iwScaled = iw * scale;
          const ihScaled = ih * scale;
          can.width = iwScaled;
          can.height = ihScaled;
          ctx.save();
          const width = can.width; const styleWidth = can.style.width;
          const height = can.height; const styleHeight = can.style.height;
          console.log(event.target.files[0]);
          if (event.target.files[0] && event.target.files[0].exifdata.Orientation) {
            // console.log(event.target.files[0].exifdata.Orientation);
            if (event.target.files[0].exifdata.Orientation > 4) {
              can.width = height; can.style.width = styleHeight;
              can.height = width; can.style.height = styleWidth;
            }
            switch (event.target.files[0].exifdata.Orientation) {
              case 2: ctx.translate(width, 0); ctx.scale(-1, 1); break;
              case 3: ctx.translate(width, height); ctx.rotate(Math.PI); break;
              case 4: ctx.translate(0, height); ctx.scale(1, -1); break;
              case 5: ctx.rotate(0.5 * Math.PI); ctx.scale(1, -1); break;
              case 6: ctx.rotate(0.5 * Math.PI); ctx.translate(0, -height); break;
              case 7: ctx.rotate(0.5 * Math.PI); ctx.translate(width, -height); ctx.scale(-1, 1); break;
              case 8: ctx.rotate(-0.5 * Math.PI); ctx.translate(-width, 0); break;
            }
          }

          ctx.drawImage(thisImage, 0, 0, iwScaled, ihScaled);
          ctx.restore();

          this.imagec = can.toDataURL();

          const imgggg = this.imagec.replace(';base64,', 'thisisathingtoreplace;');
          const imgarr = imgggg.split('thisisathingtoreplace;');
          this.base64img = imgarr[1];
          event.target.value = '';
          this.uploadphoto.push(
            { name: "https://c.tenor.com/28DFFVtvNqYAAAAC/loading.gif" }
          );
          let currenter = this.lengthof(JSON.parse(JSON.stringify(this.uploadphoto))) - 1

          const promises = [this.bento.uploadToImgbb(this.base64img)];

          console.log(this.uploadphoto);

          promiseAny(promises).then((value) => {
            console.log(value);
            this.uploadphoto[currenter] = { name: value };
          });

        };
        thisImage.src = URL.createObjectURL(event.target.files[0]);
        // eval('this.'+el+'.nativeElement.value = null;')
      });
    } else {
      Swal.close();
      alert(this.translate.instant('locale.This file is too large') + ', ' + event.target.files[0].size / (10241024) + 'MB! (' + this.translate.instant('locale.Please upload a file less than 8MB') + ')');
    }
  }

  deleteimage(code, i) {
    eval(code + '.splice(' + i + ',1);');
  }

  back() {
    this.router.canGoBack() ? this.nav.pop() : this.nav.navigateBack('tabs/tab1')
  }

  seeallrating() {
    this.nav.navigateForward('forcardetail-rating?id=' + this.id2);
  }

}
