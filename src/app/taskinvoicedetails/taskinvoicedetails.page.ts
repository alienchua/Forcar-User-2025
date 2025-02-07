import { Storage } from '@ionic/storage';
import { HttpClient } from '@angular/common/http';
import { TranslateService } from '@ngx-translate/core';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { IonRouterOutlet, ModalController, NavController, AlertController, Platform } from '@ionic/angular';
import { SafariViewController } from '@awesome-cordova-plugins/safari-view-controller/ngx';
import firebase from 'firebase';
import { PDFDocument } from 'pdf-lib';
import * as html2pdf from 'html2pdf.js';
import Swal from 'sweetalert2';


@Component({
  selector: 'app-taskinvoicedetails',
  templateUrl: './taskinvoicedetails.page.html',
  styleUrls: ['./taskinvoicedetails.page.scss'],
  standalone: false
})
export class TaskinvoicedetailsPage implements OnInit {

  constructor(
    private nav: NavController,
    public router: IonRouterOutlet,
    private actroute: ActivatedRoute,
    private http: HttpClient,
    private alertCtrl: AlertController,
    private safariViewController: SafariViewController,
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

  item = [] as any
  vendor = [] as any
  logs = [] as any
  car = [] as any
  appointment = {} as any
  id;
  getCar;
  uid;
  user = {} as any;

  rounding(temp) {
    const isMultipleOf05 = temp % 0.05 === 0;

    if (isMultipleOf05 || temp % 1 === 0.75) {
        return temp
    } else {
        const roundedValue = Math.round(temp / 0.05) * 0.05;
        return Math.max(roundedValue, 0.00) 
    }
  }

  checkfullpaid() {
    return (Math.round(this.item['price'] - this.item['total_recieve']) - Math.round(this.vouchercounter(this.item))) > 0
  }

  //get 2 decimal always return int or float
  get2Decimal(num) {
    return parseFloat(num).toFixed(2);
  }

  vouchercounter(x) {
    return (x['voucher_name'] ? (x['voucher_type'] == 'Amount' ? x['voucher_discount'] : (x['price'] * x['voucher_discount'] / 100)) : 0)
  }

  ngOnInit() {
    firebase.auth().onAuthStateChanged(a => {
      if (a) {
        this.uid = a.uid;
        this.http.post('https://api.forcar.com.my:3000/getuser', { id: this.uid }).subscribe(a => {
          this.user = a['data'];
        })
      }
    })

    this.actroute.queryParams.subscribe(s => {
      this.id = s.id
      this.http.post('https://api.forcar.com.my:3000/selectorders', { quotation_id: s.id }).subscribe(a => {
        this.item = a['data'];
        console.log(this.item);
        
        this.http.post('https://api.forcar.com.my:3000/getvendor', { id: this.item.vendorid }).subscribe(f => {
          this.vendor = f['data'];
          console.log(this.vendor);
          this.vendor.vendor_photo = JSON.parse(this.vendor['photo'])[0]?.['name'];
        })
      })
      this.http.post('https://api.forcar.com.my:3000/selectorderlogs', { quotation_id: s.id }).subscribe(a => {
        this.logs = a['data'];
      })

    })
  }

  toLoan() {
    if (this.user.limit) {

      this.http.post('https://api.forcar.com.my:3000/checkuserloan', { uid: this.uid }).subscribe(a => {
        if (a['data']?.fullpay) {
          this.applyLimits();
        } else {
          Swal.fire({
            title: 'Error',
            text: 'You have an existing ongoing or pending loan. Only one(1) loan is allowed at a time.',
            heightAuto: false,
            icon: 'error',
            confirmButtonText: 'Ok'
          })
        }
      })
    } else {
      this.nav.navigateForward('loan1?value=' + this.get2Decimal(this.item.price - this.item.total_recieve - this.vouchercounter(this.item))
        + '&id=' + this.id)
    }
  }

  async applyLimits() {
    const alert = await this.alertCtrl.create({
      header: 'Apply Limits',
      message: 'Are you sure you want to apply limits to this invoice?',
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel',
          cssClass: 'secondary',
          handler: () => {
            console.log('Confirm Cancel: blah');
          }
        }, {
          text: 'Confirm',
          handler: () => {
            console.log('Confirm Okay');

            this.http.post('https://api.forcar.com.my:3000/insertpreapprovalrequest', {
              uid: this.uid,
              order_id: this.item.quotation_id,
              amount: (this.item.price - this.item.total_recieve - this.vouchercounter(this.item)),
              serial_no: this.user.limit_no,
            }).subscribe(a => {
              console.log(a)
              if (a['success']) {
                Swal.fire({
                  heightAuto: false,
                  icon: 'success',
                  text: this.translate.instant('locale.Your loan is currently pending for approval'),
                  timer: 1600,
                  showConfirmButton: false,
                })
              }
            })

            // this.nav.navigateForward('loan1?value=' + this.get2Decimal(this.item.price - this.item.total_recieve - this.vouchercounter(this.item))
            //   + '&id=' + this.id)
          }
        }
      ]
    });

    await alert.present();
  }

  parser(x) {
    return x ? JSON.parse(x)[0].name : ''
  }


  lengthof(x) {
    return Object.keys(x || []).length
  }

  async presentAlert() {
    const alert = await this.alertCtrl.create({
      header: this.translate.instant('locale.Payment'),
      subHeader: 'RM ' + (this.get2Decimal(this.item.price - this.item.total_recieve - this.vouchercounter(this.item))) + ' ' + this.translate.instant('locale.Payment Due'),
      message: this.translate.instant('locale.Please Enter Payment Amount'),
      inputs: [
        {
          name: 'username',
          placeholder: this.translate.instant('locale.Payment Amount'),
          type: 'number'
        },
      ],
      buttons: [
        {
          text: this.translate.instant('button.Cancel'),
          role: 'cancel',
          handler: data => {
            console.log('Cancel clicked');
          }
        },
        {
          text: this.translate.instant('button.Confirm'),
          handler: data => {
            console.log(data)
            if (data.username) {
              this.paymentlog(data.username)
            }
          }
        },
      ],
    });

    await alert.present();
  }

  confirmPayLater() {
    Swal.fire({
      icon: 'info',
      title: this.translate.instant('locale.Pay Later'),
      text: this.translate.instant('locale.Amount will be added to your Pay Later tab'),
      heightAuto: false,
      showCancelButton: true,
      cancelButtonText: this.translate.instant('button.Cancel'),
      confirmButtonText: this.translate.instant('button.Confirm'),
      reverseButtons: true,
     
    }).then(res => {
      if (res.isConfirmed) {
        this.http.post('https://api.forcar.com.my:3000/getuserpaylater', { userid: this.uid }).subscribe(result => {
          if (result) {
            Swal.fire({
              title: this.translate.instant('locale.Success'),
              text: this.translate.instant('locale.Amount added to Pay Later'),
              heightAuto: false,
              timer: 1000,
              didOpen: () => {
                this.http.post('https://api.forcar.com.my:3000/insertpaylaterlog', { uid: this.uid, vendor_uid: this.vendor.vendor_id, date: new Date().getTime(), amount: this.proper2(this.item.price * 100) }).subscribe(paid => {
                  this.nav.pop();
                })
              }
            })
          } else {
            Swal.fire({
              title: this.translate.instant('locale.Not Verifed'),
              text: this.translate.instant('locale.Please verify to use Pay Later'),
              heightAuto: false,
              showCancelButton: true,
              reverseButtons: true,
             
            }).then(after => {
              if (after.isConfirmed) {
                Swal.close()
                this.nav.navigateForward('support')
              }
            })
          }
        })

      }
    })
  }

  proper2(x) {
    return Math.round((parseFloat(x || 0) + Number.EPSILON) * 100) / 100
  }

  viewinvoice = false

  // async presentPrompt() {
  //   let alert = await this.alertCtrl.create({
  //     header: 'qweqweqweqweqweqweqweqweqweqeqwewq',
  //     inputs: [
  //       {
  //         name: 'username',
  //         placeholder: 'Username'
  //       }
  //     ],
  //     buttons: [
  //       {
  //         text: 'Cancel',
  //         role: 'cancel',
  //         handler: data => {
  //           console.log('Cancel clicked');
  //         }
  //       },
  //       {
  //         text: 'Login',
  //         handler: data => {

  //           console.log(data)
  //         }
  //       }
  //     ]
  //   });
  //   alert.present();
  // }

  paymentlog(x) {

    // console.log(x)
    let keyer = firebase.database().ref('payment_pending').push({
      amount: this.proper2(x),
      amount_actual: this.proper2(x),
      date: new Date().getTime(),
      from_who: this.item['userid'],
      rate: 0,
      remark: 'Order Online Payment',
      to_who: this.item['vendorid'],
      type: 'Online', // this.paid_type ||
      orderid: this.item['quotation_id'],
      payment_remark: '', // this.paid_remark ||
      payment_id: '', // this.paid_record || 
    }).key

    let body2 = {
      amount: this.proper2(x * 100), //x * 
      orderdescription: 'Pay to Order ' + this.item['invoice_id'], // + '(' + this.item['vendor_name'] + ')'
      ordertitle: 'Payment ' + '(' + this.item['invoice_id'] + ') ' + new Date().toLocaleDateString(),
      orderid: keyer,
      redirecturl: 'https://forcar.page.link/6BG2',
      callbackurl: 'https://api.forcar.com.my:3000/logscallback?orderid=' + keyer,
    }

    console.log(body2);
    this.http.post('https://api.forcar.com.my:3000/revmonster', body2).subscribe(a => {
      console.log(a['item'].url)

      if (Object.values(a).length) {

        this.safariViewController.isAvailable()
          .then((available: boolean) => {
            if (available) {
              this.safariViewController.show({
                // url: JSON.parse(a['message']['body']).url,
                url: a['item'].url,
                transition: 'curl',
                enterReaderModeIfAvailable: true,
              })
                .subscribe((result: any) => {
                  // if (result.event === 'opened') 
                  // // swal.close();
                  // else if (result.event === 'loaded') 
                  // // swal.close();
                  // else if (result.event === 'closed') 
                  // // swal.close();
                },
                  (error: any) => {
                    // swal.close()
                    // window.open(JSON.parse(a['message']['body']).url, '_tab')
                    window.open(a['item'].url, '_tab')
                  }
                );

            } else {
              // swal.close()
              // window.open(JSON.parse(a['message']['body']).url, '_tab');
              window.open(a['item'].url, '_tab')
            }
          }).catch(e => {
            // swal.close()
            // window.open(JSON.parse(a['message']['body']).url, '_tab');
            window.open(a['item'].url, '_tab')
          });

        // console.log(a);
      } else {
        // swal({
        //   icon: 'error',
        //   title: '系统错误',
        //   text: '系统出现问题, 请重试',
        //   closeOnEsc: false,
        //   closeOnClickOutside: false,
        //   buttons: [false],
        //   timer: 1500
        // });
      }

    }, e => {
      console.log(e);
    })

  }

  getsubtotal() {
    return (this.item?.products || []).reduce((a, b) => a + (((b['price']) + (b['sst'] ? (b['price'] * (this.item['sst'] / 100) ) : 0)) * b['qty']), 0);
  }

  getsst() {
    return (this.item?.products || []).reduce((a, b) => a + ((b['sst'] ? ((b['price']) * (this.item['sst'] / 100) ) : 0) * b['qty']), 0);
  }

  back() {
    this.viewinvoice ? this.viewinvoice = false : (this.router.canGoBack() ? this.nav.pop() : this.nav.navigateBack('tabs/tab1'))
  }

  download() {
    // https://user.forcar.com.my
    // http://localhost:8100/
    let link = 'https://user.forcar.com.my/downloader?id=' + this.id + '&type=inv'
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

