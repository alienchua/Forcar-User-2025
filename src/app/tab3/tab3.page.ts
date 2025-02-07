import { Component, OnInit } from '@angular/core';
import Swal from 'sweetalert2';
import firebase from 'firebase';
import { AlertController, NavController } from '@ionic/angular';
import { Storage } from '@ionic/storage';
import { HttpClient } from '@angular/common/http'; import { SafariViewController } from '@awesome-cordova-plugins/safari-view-controller/ngx';
import { TranslateService } from '@ngx-translate/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss'],
  standalone: false
})
export class Tab3Page implements OnInit {

  constructor(
    private nav: NavController,
    private http: HttpClient,
    public alertController: AlertController,
    private safariViewController: SafariViewController,
    private storage: Storage,
    private translate: TranslateService,
    private actRoute: ActivatedRoute
  ) {
  }

  user = [] as any;
  lang;
  old;
  trigger1: boolean = false;
  trigger2: boolean = false;
  trigger3: boolean = false;

  async ngOnInit() {
    this.lang = await this.storage.get('lang');
    this.old = this.lang;
    firebase.auth().onAuthStateChanged(a => {
      if (a.uid) {
        this.actRoute.queryParams.subscribe(() => {
          this.http.post('https://api.forcar.com.my:3000/getuser', { id: a.uid }).subscribe(a => {
            this.user = a['data'];
          })
        })
      } else {
        this.nav.navigateRoot('login', { animationDirection: 'back' });
      }
    })
  }

  edit() {
    this.nav.navigateForward('profile-edit?userid=' + this.user.id);
  }

  comingsoon() {
    const Toast = Swal.mixin({
      toast: true,
      position: 'top',
      showConfirmButton: false,
      timer: 1500,
      timerProgressBar: true,
    })

    Toast.fire({
      icon: 'info',
      title: this.translate.instant('locale.Coming Soon')
    })
  }

  async promo() {
    console.log('click here')
    const alert = await this.alertController.create({
      // cssClass: 'my-custom-class',
      header: this.translate.instant('locale.Promo Code'),
      inputs: [
        {
          name: 'code',
          type: 'text',
          placeholder: this.translate.instant('locale.Enter Code')
        }
      ],
      buttons: [
        {
          text: this.translate.instant('button.Cancel'),
          role: 'cancel',
          cssClass: 'secondary',
          handler: () => {

          }
        }, {
          text: this.translate.instant('button.Confirm'),
          handler: (data) => {

           console.log(data['code'])
           this.http.post('https://api.forcar.com.my:3000/redeempincode', { userid: this.user.id , code : data['code'] }).subscribe(a => {
            // this.user = a['data'];
            console.log(a)
            if(a['success'] == true){

              this.nav.navigateForward('vouchers');

              Swal.fire({
                title: this.translate.instant('locale.Success'),
                text: '',
                icon: 'success',
                heightAuto: false,
                showConfirmButton: false,
                timer: 1000,
               
              });

            }else{

              Swal.fire({
                title: this.translate.instant('locale.Error'),
                text: a['message'],
                icon: 'error',
                heightAuto: false,
                showConfirmButton: false,
                timer: 1000,
               
              });

            }

          })

          }
        }]
  })

  await alert.present();
}


  async chgpassword() {
    const alert = await this.alertController.create({
      // cssClass: 'my-custom-class',
      header: this.translate.instant('locale.Change Password'),
      subHeader: this.translate.instant('locale.Default Password') + ': forcar123',
      inputs: [
        {
          name: 'pw0',
          type: 'password',
          placeholder: this.translate.instant('locale.Enter your old password')
        },
        {
          name: 'pw1',
          type: 'password',
          placeholder: this.translate.instant('locale.Enter your new password')
        },
        {
          name: 'pw2',
          type: 'password',
          placeholder: this.translate.instant('locale.Re-enter your new password')
        },
      ],
      buttons: [
        {
          text: this.translate.instant('button.Cancel'),
          role: 'cancel',
          cssClass: 'secondary',
          handler: () => {

          }
        }, {
          text: this.translate.instant('button.Confirm'),
          handler: (data) => {

            if (data['pw0'] != this.user['password']) {

              Swal.fire({
                title: this.translate.instant('locale.Something went wrong'),
                text: this.translate.instant("locale.Old password doesn't match. Please try again!"),
                icon: 'error',
                heightAuto: false,
                showConfirmButton: false,
                timer: 2000,
               
              });

            } else if (data['pw1'] != data['pw2']) {

              Swal.fire({
                title: this.translate.instant('locale.Something went wrong'),
                text: this.translate.instant("locale.New password doesn't match. Please try again!"),
                icon: 'error',
                heightAuto: false,
                showConfirmButton: false,
                timer: 2000,
               
              });
            } else {
              Swal.fire({
                title: this.translate.instant('locale.Change Password'),
                text: this.translate.instant('locale.Are you sure?'),
                icon: 'warning',
                showCancelButton: true,
                reverseButtons: true,
                heightAuto: false,
                confirmButtonText: this.translate.instant('button.Confirm'),
               
              }).then(a => {
                if (a.isConfirmed) {
                  this.http.post('https://api.forcar.com.my:3000/changepassword', {
                    uid: this.user['id'],
                    password: data['pw1'],
                    type: 'user'

                  }).subscribe(f => {
                    Swal.fire({
                      title: this.translate.instant('locale.Change Password Complete'),
                      text: this.translate.instant('locale.Password Changed Successfully!'),
                      icon: 'success',
                      heightAuto: false,
                      showConfirmButton: false,
                      timer: 1000,
                     
                    });

                  })

                }
              })
            }


          }
        }
      ]
    });

    await alert.present();
  }

  terms() {
    this.nav.navigateForward('terms')
  }

  termspp() {
    this.nav.navigateForward('term-pp')
  }

  termsrefund() {
    this.nav.navigateForward('term-refund')
  }

  preapproval() {
    this.nav.navigateForward('loan1')
  }

  contactus() {
    this.nav.navigateForward('loan3')

    // let holder = "https://wa.me/+60147360014?text=Hi, " + this.user.name + " here from 'Contact Us'. I would like to ask "
    // let safariCtrl = this.safariViewController
    // safariCtrl.isAvailable()
    //   .then((available: boolean) => {
    //     if (available) {
    //       safariCtrl.show({
    //         url: holder,
    //         transition: 'curl',
    //         enterReaderModeIfAvailable: true,
    //       })
    //         .subscribe((result: any) => {
    //           if (result.event === 'opened') console.log('Opened');
    //           else if (result.event === 'loaded') console.log('Loaded');
    //           else if (result.event === 'closed') console.log('Closed');
    //         },
    //           (error: any) => window.open(holder)
    //         );
    //     } else {
    //       window.open(holder);
    //     }
    //   }
    //   ).catch(a => {
    //     window.open(holder);
    //   });

  }

  about() {
    let holder = 'https://forcar.com.my';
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

  pathto(x) {
    this.nav.navigateForward(x + '?userid=' + this.user.id)
  }

  ticket() {
    this.nav.navigateForward('support-ticket?userid=' + this.user.id)
  }

  logout() {

    Swal.fire({
      title: this.translate.instant('locale.Log Out'),
      text: this.translate.instant('locale.Are you sure want to logout?'),
      icon: 'warning',
      heightAuto: false,
      confirmButtonText: this.translate.instant('button.Confirm'),
      reverseButtons: true,
      cancelButtonText: this.translate.instant('button.Cancel'),
      showCancelButton: true,
     
    }).then(a => {

      if (a.isConfirmed) {
        firebase.auth().signOut()

      }

    }
    )

  }

  action(x) {
    this.lang = x;
    if (x != this.old) {
      Swal.fire({
        title: (x == 'en' ? 'Confirmation' : x == 'ms' ? 'Pengesahan' : '确认'),
        text: (x == 'en' ? 'Are you sure to change language?' : x == 'ms' ? 'Adakah anda pasti menukar bahasa?' : '是否确定更改语言'),
        confirmButtonText: (x == 'en' ? 'Confirm' : x == 'ms' ? 'Pasti' : '确定'),
        cancelButtonText: (x == 'en' ? 'Cancel' : x == 'ms' ? 'Batal' : '取消'),
        showCancelButton: true,
        reverseButtons: true,
        heightAuto: false,
       
      }).then(ans => {
        if (ans.isConfirmed) {
          this.storage.set('lang', x);
          this.nav.navigateRoot('tabs/tab3');
          setTimeout(() => {
            window.location.reload();
          }, 100);
        } else {
          this.lang = this.old;
        }
      })
    }

  }

  deleteaccount(){

    Swal.fire({
      title: this.translate.instant('locale.Delete Account'),
      text: this.translate.instant('locale.Are you sure want to update your Information?'),
      icon: 'warning',
      showCancelButton: true,
      heightAuto: false,
      confirmButtonText: this.translate.instant('button.Confirm'),
      reverseButtons: true,
      cancelButtonText: this.translate.instant('button.Cancel'),
      cancelButtonColor: '#ff0000',
     
    }).then(a => {

      if (a.isConfirmed) {

   
        Swal.fire({
          title: this.translate.instant('locale.Account Delete Success'),
          text: this.translate.instant('locale.Your Account has Deleted!'),
          icon: 'success',
          heightAuto: false,
          showConfirmButton: false,
          timer: 1000,
         
        }).then( () =>{

          firebase.auth().signOut()
          this.nav.navigateRoot('login')

        });

      }

    })

  }

}
