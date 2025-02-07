import Swal from 'sweetalert2';
import firebase from 'firebase';
import { Storage } from '@ionic/storage';
import { NavController } from '@ionic/angular';
import { ActivatedRoute } from '@angular/router';
import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: false
})
export class LoginPage implements OnInit {

  constructor(
    public http: HttpClient,
    private storage: Storage,
    private nav: NavController,
    private actRoute: ActivatedRoute,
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

  code = '';
  email = '';
  id;
  key = [] as any;
  otp = false;
  oriuser = {} as any;
  password = '';
  phone = '+60';
  show = false;
  step = 0;
  stepforward = 0;
  terms = false;
  timer = 30;
  timers;
  toshow = 1;
  user = [] as any;

  async ngOnInit() {

    this.actRoute.queryParams.subscribe(ccc => {

      if (ccc['toparse']) {

        let holdering = ccc['toparse'];
        let holdobject = {} as any;

        (holdering.split("anotherarray")).forEach(element => {
          holdobject[element.split("equalto")[0]] = element.split("equalto")[1]
          // console.log(element.split("equalto")[0] + '=' + element.split("equalto")[1])
        });

        if (holdobject['route']) {
          let holdquery = Object.entries(holdobject).reduce((a, b) => a + (b[0] + '=' + b[1] + '&'), "")
          this.nav.navigateRoot(holdobject['route'] + '?' + holdquery.substring(0, (holdquery || '').length - 1))
        } else {
          this.nav.navigateRoot('tabs/tab1')
        }

      } else {
        this.actRoute.queryParams.subscribe(a => {
          if (a['toparse']) {

            let holdering = a['toparse'];
            let holdobject = {} as any;

            (holdering.split("anotherarray")).forEach(element => {
              holdobject[element.split("equalto")[0]] = element.split("equalto")[1]
              // console.log(element.split("equalto")[0] + '=' + element.split("equalto")[1])
            });

            if (holdobject['loginid']) {

              this.http.post('https://api.forcar.com.my:3000/getuser', {
                id: holdobject['loginid']
              }).subscribe(f => {
                if (f['data']) {
                  this.user = f['data']
                  firebase.auth().signInWithEmailAndPassword(this.user.email, this.user.password)
                }
              })

            }

          } else {
            firebase.auth().onAuthStateChanged(user => {
              if (user) {
                Swal.fire({
                  icon: 'success',
                  text: this.translate.instant('locale.Login Success!'),
                  title: this.translate.instant('locale.Success'),
                  timer: 1000,
                  heightAuto: false,
                  showConfirmButton: false,
                 
                  didOpen: () => {
                    this.nav.navigateRoot('tabs/tab1');
                  }
                })
              }
            })
          }
        })
      }

    })


  }



  //  FORGOT PASSWORD
  //  FORGOT PASSWORD
  //  FORGOT PASSWORD
  //  FORGOT PASSWORD
  //  FORGOT PASSWORD

  verified() {
    if (this.code == this.key.reduce((a, b) => a += b, '')) {
      this.step = 2;
    } else {
      Swal.fire({
        icon: "error",
        title: this.translate.instant('locale.Error'),
        text: this.translate.instant("locale.Incorrect. Please try again."),
        heightAuto: false,
        showConfirmButton: false,
        timer: 700,
       
      })
    }
  }



  complete() {
    if (this.user.password.length > 5) {
      Swal.fire({
        title: this.translate.instant('locale.Confirmation'),
        text: this.translate.instant('locale.Confirm reset password?'),
        icon: 'info',
        showConfirmButton: true,
        showCancelButton: true,
        cancelButtonText: this.translate.instant('button.Cancel'),
        heightAuto: false,
        confirmButtonText: this.translate.instant('button.Confirm'),
        reverseButtons: true,
       

      }).then(a => {
        if (a.isConfirmed) {
          Swal.fire({
            title: this.translate.instant('locale.Processing'),
            text: this.translate.instant('locale.Please wait...'),
            heightAuto: false,
            showConfirmButton: false,
            didOpen: () => {
              Swal.showLoading(null);
              this.http.post('https://api.forcar.com.my:3000/changepassword', {
                uid: this.id,
                password: this.user.password,
                type: 'user',
              }).subscribe(f => {
                Swal.fire({
                  icon: "success",
                  title: this.translate.instant('locale.Success'),
                  text: this.translate.instant('locale.Change Successfully!'),
                  heightAuto: false,
                  showConfirmButton: false,
                  timer: 700,
                }).then(() => {
                  this.back();
                })

              })
            },
           
          });
        }
      });
    } else {
      Swal.fire({
        icon: "error",
        title: this.translate.instant('locale.Fail'),
        text: this.translate.instant('locale.Password must be 6 character above'),
        timer: 700,
        heightAuto: false,
        showConfirmButton: false,
       
      })
    }
  }

  //  FORGOT PASSWORD
  //  FORGOT PASSWORD
  //  FORGOT PASSWORD
  //  FORGOT PASSWORD
  //  FORGOT PASSWORD














  //  LOGIN
  //  LOGIN
  //  LOGIN
  //  LOGIN
  //  LOGIN

  numberOnlyValidation(event: any) {
    const pattern = /[0-9]/;
    let inputChar = String.fromCharCode(event.charCode);

    if (!pattern.test(inputChar)) {
      // invalid character, prevent input
      event.preventDefault();
    }
  }

  signup() {
    document.getElementById('loginSlideForm').style.transform = "translateX(-200vw)";
    document.getElementById('loginFloatTop').style.right = '-20vw';
    document.getElementById('loginFloatBottom').style.left = '-20vw';
    this.toshow = 0;
    // this.nav.navigateForward('login-signup');
  }

  forgotpassword() {
    document.getElementById('loginSlideForm').style.transform = "translateX(-0vw)";
    document.getElementById('loginFloatTop').style.right = '-70vw';
    document.getElementById('loginFloatBottom').style.left = '-70vw';
    this.toshow = 2;
    // this.nav.navigateForward('login-password');
  }

  login() {

    if (this.phone && this.password) {

      document.getElementById('loginFloatTop').style.transform = 'scale(3)';
      document.getElementById('loginFloatBottom').style.transform = 'scale(3)';

      let temp = this.phone.replace(/[^0-9]/g, '');

      Swal.fire({
        text: this.translate.instant('locale.Please wait...'),
        title: this.translate.instant('locale.Processing'),
        heightAuto: false,
        confirmButtonText: this.translate.instant('button.Confirm'),
        reverseButtons: true,
        didOpen: () => {
          Swal.showLoading(null);

          this.http.post('https://api.forcar.com.my:3000/getuseremail', {
            phone: temp
          }).subscribe(f => {
            if (f['data']) {

              firebase.auth().signInWithEmailAndPassword(f['data'].email, this.password).catch(e => {
                Swal.fire({
                  icon: 'error',
                  text: e.message,
                  title: this.translate.instant('locale.Error'),
                  timer: 1900,
                  heightAuto: false,
                  showConfirmButton: false,
                 
                }).then(() => {
                  document.getElementById('loginFloatTop').style.transform = 'scale(1)';
                  document.getElementById('loginFloatBottom').style.transform = 'scale(1)';
                })
              })

            } else {
              Swal.fire({
                icon: 'error',
                text: this.translate.instant('locale.This phone number is invalid'),
                title: this.translate.instant('locale.Error'),
                timer: 1000,
                heightAuto: false,
                showConfirmButton: false,
               
              }).then(() => {
                document.getElementById('loginFloatTop').style.transform = 'scale(1)';
                document.getElementById('loginFloatBottom').style.transform = 'scale(1)';
              })

            }
          })

        },
       
      })
    } else {
      Swal.fire({
        icon: 'error',
        text: this.translate.instant('locale.Please enter your phone and password'),
        title: this.translate.instant('locale.Error'),
        timer: 1000,
        heightAuto: false,
        showConfirmButton: false,
       
      }).then(() => {
        document.getElementById('loginFloatTop').style.transform = 'scale(1)';
        document.getElementById('loginFloatBottom').style.transform = 'scale(1)';
      })
    }

  }

  //  LOGIN
  //  LOGIN
  //  LOGIN
  //  LOGIN
  //  LOGIN

















  //  SIGN UP
  //  SIGN UP
  //  SIGN UP
  //  SIGN UP
  //  SIGN UP



  nexterSignUp() {
    if (this.user.password && this.user.contact && this.terms) {

      this.http.post('https://api.forcar.com.my:3000/checkphone', { phone: this.condis(this.user.contact) }).subscribe((s) => {
        this.oriuser = s['data'][0];
        this.otp = s['data'][0] ? s['data'][0].otp : false;

        // if (this.lengthof(s['data']) > 0 && s['data'][0].otp) {
        //   Swal.fire({
        //     icon: 'error',
        //     title: this.translate.instant('locale.Error'),
        //     text: this.translate.instant('locale.This contact number is used by other people!'),
        //     timer: 1000,
        //     heightAuto: false,
        //     showConfirmButton: false,
        //    
        //   })
        // } else {
        this.stepforward = 1;
        this.timer = 30;
        this.callsms(this.condis(this.user.contact));
        this.timers = setInterval(() => {
          if (this.timer <= 0) {
            clearInterval(this.timers);
          } else {
            this.timer -= 1;
          }
        }, 1000);
        // }
      });
    } else {
      Swal.fire({
        icon: 'error',
        title: this.translate.instant('locale.Error'),
        text: this.translate.instant('locale.Please fill in all required fields'),
        timer: 1000,
        heightAuto: false,
        showConfirmButton: false,
       
      })
    }
  }

  verifiedSignUp() {
    if (this.code == this.key.reduce((a, b) => a += b, '')) {

      if (this.lengthof(this.oriuser)) {
        this.http.post('https://api.forcar.com.my:3000/updateuser', { id: this.oriuser['id'], otp: true, create_by: 'users', password: this.user.password }).subscribe(e => {
          this.http.post('https://api.forcar.com.my:3000/changepassword', { uid: this.oriuser['id'], password: this.user.password, type: 'user' }).subscribe(f => {
            Swal.fire({
              icon: "success",
              title: this.translate.instant('locale.Success'),
              text: this.translate.instant('locale.Create Successfully!'),
              timer: 1000,
              heightAuto: false,
              showConfirmButton: false,
             
              didOpen: () => {
                firebase.auth().signInWithEmailAndPassword((this.condis(this.user.contact) + '@gmail.com'), this.user.password).then(() => {

                  this.nav.navigateRoot('tabs/tab1')
                })
              }
            });
          });
        })
      } else {
        this.http.post('https://api.forcar.com.my:3000/insertuser', {
          date: new Date().getTime(),
          email: (this.condis(this.user.contact) + '@gmail.com'),
          name: 'New user - ' + this.condis(this.user.contact),
          password: this.user.password,
          phone: this.condis(this.user.contact),
          status: true,
          otp: true,
          create_by: 'users',
          photo: 'assets/icon/icon.png'
        }).subscribe(f => {
          Swal.fire({
            icon: "success",
            title: this.translate.instant('locale.Success'),
            text: this.translate.instant('locale.Create Successfully!'),
            heightAuto: false,
            timer: 1000,
            showConfirmButton: false,
           
            didOpen: () => {
              firebase.auth().signInWithEmailAndPassword((this.condis(this.user.contact) + '@gmail.com'), this.user.password).then(() => {

                this.nav.navigateRoot('tabs/tab1')
              })
            }
          });
        })
      }
    } else {
      Swal.fire({
        icon: "error",
        title: this.translate.instant('locale.Fail'),
        text: this.translate.instant("locale.Incorrect. Please try again."),
        timer: 1000,
        heightAuto: false,
        showConfirmButton: false,
       
      })
    }
  }

  //  SIGN UP
  //  SIGN UP
  //  SIGN UP
  //  SIGN UP
  //  SIGN UP
















  callsms(x) {
    this.code = Math.floor(100000 + Math.random() * 900000).toString();
    this.http.post('https://api.forcar.com.my:3000/smsprovide', {
      phone: x,
      code: this.code,
    }).subscribe(a => {
      console.log(a);
    })
  }

  OTPer(x, y) {
    let format = /\d+/;
    let temp = <HTMLDataElement>document.getElementById(y);
    if (temp.value.match(format) ? temp.value.match(format).input != '' : false) {
      if (x != 'finish') {
        document.getElementById(x).focus();
      } else {
        console.log('verified');
      }
    } else {
      temp.value = null;
    }
  }

  condis(x) {
    if (((x || '').toString()).substring(0, 1) == '+') {
      return x.substring(1, x.length)
    } else if (((x || '').toString()).substring(0, 1) == '6') {
      return x
    } else if (((x || '').toString()).substring(0, 1) == '0') {
      return '6' + x
    } else {
      return '60' + x
    }
  }
  nexter() {
    if (this.user.contact) {
      this.http.post('https://api.forcar.com.my:3000/checkphone', { phone: this.condis(this.user.contact) }).subscribe((s) => {
        if (this.lengthof(s['data']) > 0) {
          this.id = s['data'][0].id;
          this.step = 1;
          this.timer = 30;
          this.callsms(this.condis(this.user.contact));
          this.timers = setInterval(() => {
            if (this.timer <= 0) {
              clearInterval(this.timers);
            } else {
              this.timer -= 1;
            }
          }, 1000);
        } else {
          Swal.fire({
            icon: 'error',
            title: this.translate.instant('locale.Error'),
            text: this.translate.instant('locale.This contact number does not exist!'),
            timer: 700,
            heightAuto: false,
            showConfirmButton: false,
           
          })
        }
      });
    } else {
      Swal.fire({
        icon: 'error',
        title: this.translate.instant('locale.Error'),
        text: this.translate.instant('locale.Please fill in all required fields'),
        timer: 700,
        heightAuto: false,
        showConfirmButton: false,
       
      })
    }
    // call sms 
  }


  back() {
    document.getElementById('loginSlideForm').style.transform = "translateX(-100vw)";
    document.getElementById('loginFloatTop').style.right = '-40vw';
    document.getElementById('loginFloatBottom').style.left = '-40vw';
    this.toshow = 1;
  }

  termers() {
    this.nav.navigateForward('terms');
  }

  lengthof(x) {
    return x ? Object.values(x).length : 0;
  }

  resend() {
    this.callsms(this.condis(this.user.contact));
    this.timer = 30;
    this.timers = setInterval(() => {
      if (this.timer <= 0) {
        clearInterval(this.timers);
      } else {
        this.timer -= 1;
      }
    }, 1000);
  }

}
