import { Component, OnInit } from '@angular/core';
import { NavController, ModalController, ActionSheetController, ToastController, Platform } from '@ionic/angular';
import Swal from 'sweetalert2';
import firebase from 'firebase';
import { TranslateService } from '@ngx-translate/core';
import { Storage } from '@ionic/storage';
import { SafariViewController } from '@awesome-cordova-plugins/safari-view-controller/ngx';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute } from '@angular/router';
import { SelectorPage } from '../selector/selector.page';
import { baseUrl } from 'src/environments/environment.prod';
import { Geolocation } from '@capacitor/geolocation';
import { FcmService } from '../fcm.service';
import { mapKey } from 'src/environments/environment.prod';
import 'leaflet';
import "leaflet-rotate";
// import { Camera, CameraResultType, CameraSource, Photo } from '@capacitor/camera';
import { Clipboard } from '@capacitor/clipboard';

declare var google: any;
declare var L: any;

@Component({
  selector: 'app-forsupportbattery',
  templateUrl: './forsupportbattery.page.html',
  styleUrls: ['./forsupportbattery.page.scss'],
  standalone: false
})
export class ForsupportbatteryPage implements OnInit {

  constructor(
    public nav: NavController,
    private translate: TranslateService,
    private storage: Storage,
    private safariViewController: SafariViewController,
    private http: HttpClient,
    private actRoute: ActivatedRoute,
    private modalCtrl: ModalController,
    private socket: FcmService,
    private actionSheetCtrl: ActionSheetController,
    private toastController: ToastController,
    private platform: Platform,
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

    platform.ready().then(() => {
      this.platform.resume.subscribe(() => {
        if (this.uid && this.order) {
          // this.http.post(baseUrl + 'readbatteryorderstatus', { uid: this.uid }).subscribe(async (res) => {
          //   if (Object.keys(res).length) {
          //     this.order = await res['data'];

          //     if (res['data']['status'] == 'Pending') {
          //       this.timerafterrequest = setInterval(() => {
          //         if (!Swal.isVisible() && this.order['status'] == "Pending") {
          //           Swal.fire({
          //            
          //             heightAuto: false,
          //             text: this.translate.instant('locale.Seems like the vendor is not responding'),
          //             showCancelButton: true,
          //             reverseButtons: true,
          //             cancelButtonText: this.translate.instant('locale.Cancel Order'),
          //             confirmButtonText: this.translate.instant('locale.Wait')
          //           }).then(res => {
          //             if (res.isDismissed) {
          //               this.cancelRequest();
          //             }
          //           })
          //         }
          //       }, 90 * 1000)
          //     }

          //     if (this.order.riderid) {
          //       this.http.post(baseUrl + 'readriderinformation', { riderid: this.order.riderid }).subscribe(rider => {
          //         this.order.rider = rider['data'];
          //       })
          //     }
          //     this.socket.joinRoom('batteryno' + this.order['no']);
          //     this.socket.getSocket().on('batteryno' + this.order['no'], res => {

          //       if (res['status'] == 'Cancelled') {
          //         if (this.timerafterrequest) clearInterval(this.timerafterrequest);
          //       }

          //       if (res['status'] == 'Accepted') {
          //         if (this.timerafterrequest) clearInterval(this.timerafterrequest);

          //         if (res['riderid']) {
          //           this.http.post(baseUrl + 'readriderinformation', { riderid: res['riderid'] }).subscribe(rider => {
          //             this.order.rider = rider['data'];
          //           })
          //         }
          //       }

          //       if (res['status'] == 'Complete') {
          //         this.socket.leaveRoom('batteryno' + this.order['no']);
          //         if (this.destination) this.destination = null;
          //         if (this.marker) this.marker = null;
          //         if (this.riderlatlng) this.riderlatlng = null;
          //       }

          //       if (res['cart']) {
          //         this.order.total = res['cart']['total'];
          //         this.order.cart = res['cart']['cart'];
          //       }

          //       if (res['message'] == 'riderlatlng') {
          //         this.riderlatlng = { lat: res['lat'], lng: res['lng'] }
          //         this.pinpointrider(this.riderlatlng.lat, this.riderlatlng.lng);
          //       }

          //       if (res['status']) {
          //         this.order.status = res['status'];
          //         this.order.timeline.push(res['timeline']);
          //       }
          //     })
          //   }
          // })
        }
      });
    });
  }

  details = {} as any;
  focus;
  user;
  cars;
  mycar = true;
  popOption = {
    message: 'Car Plate',
  }
  coords = {
    lat: 0,
    lng: 0
  }
  uid;
  selectedVendor;
  order = {} as any;
  loaded = false;
  async ngOnInit() {

    firebase.auth().onAuthStateChanged(a => {
      if (a) {
        this.uid = a['uid'];
        this.actRoute.queryParams.subscribe(() => {
          this.http.post('https://api.forcar.com.my:3000/getuser', { id: this.uid }).subscribe(async b => {
            this.user = await b['data'];
            if (this.user) {
              this.details['name'] = this.user['name'];
            }
          })

          this.http.post(baseUrl + 'readbatteryorderstatus', { uid: this.uid }).subscribe(async order => {
            if (Object.keys(order).length) {
              this.order = await order['data'];
              // If order more than 5 minutes still pending then cancel it else show progress
              if (Date.now() - this.order.order_time > 300000 && this.order.status == "Pending") {
                this.http.post(baseUrl + 'cancelbatteryorder', { orderid: this.order.no, from: this.order.name, remark: 'no respond more than 5 mins', riderid: this.order.riderid || null, userid: this.uid }).subscribe(async (res) => {
                  const toast = await this.toastController.create({
                    message: this.translate.instant('locale.Cancelled'),
                    duration: 1500,
                    position: 'bottom',
                  });

                  await toast.present();
                })
              } else {
                if (this.order.image && this.order.image.length) this.imgList = JSON.parse(this.order.image);
                if (order['data']['status'] == 'Pending') {
                  this.timerafterrequest = setInterval(() => {
                    if (!Swal.isVisible() && this.order['status'] == "Pending") {
                      Swal.fire({
                       
                        heightAuto: false,
                        text: this.translate.instant('locale.Seems like the vendor is not responding'),
                        showCancelButton: true,
                        reverseButtons: true,
                        cancelButtonText: this.translate.instant('locale.Cancel Order'),
                        confirmButtonText: this.translate.instant('locale.Wait')
                      }).then(res => {
                        if (res.isDismissed) {
                          this.cancelRequest();
                        }
                      })
                    }
                  }, 90 * 1000)
                }

                if (this.order.riderid) {
                  this.http.post(baseUrl + 'readriderinformation', { riderid: this.order.riderid }).subscribe(rider => {
                    this.order.rider = rider['data'];
                  })
                }
                this.socket.joinRoom('batteryno' + this.order['no']);
                this.socket.getSocket().on('batteryno' + this.order['no'], res => {

                  if (res['status'] == 'Cancelled') {
                    if (this.timerafterrequest) clearInterval(this.timerafterrequest);
                  }

                  if (res['status'] == 'Accepted') {
                    if (this.timerafterrequest) clearInterval(this.timerafterrequest);
                    if (Swal.isVisible) Swal.close();

                    if (res['riderid']) {
                      this.http.post(baseUrl + 'readriderinformation', { riderid: res['riderid'] }).subscribe(rider => {
                        this.order.rider = rider['data'];
                      })
                    }
                  }

                  if (res['status'] == 'Complete') {
                    this.socket.leaveRoom('batteryno' + this.order['no']);
                    if (this.destination) this.destination = null;
                    if (this.marker) this.marker = null;
                    if (this.riderlatlng) this.riderlatlng = null;

                    Swal.fire({
                      heightAuto: false,
                      icon: 'success',
                      title: this.translate.instant('locale.Order completed'),
                      timer: 1200,
                      showConfirmButton: false
                    })
                  }

                  if (res['cart']) {
                    this.order.total = res['cart']['total'];
                    this.order.cart = res['cart']['cart'];
                  }

                  if (res['message'] == 'riderlatlng') {
                    this.riderlatlng = { lat: res['lat'], lng: res['lng'] }
                    this.pinpointrider(this.riderlatlng.lat, this.riderlatlng.lng);
                  }

                  if (res['status']) {
                    this.order.status = res['status'];
                    if (this.order) this.order.timeline.push(res['timeline']);
                  }
                })
              }
            }

            this.loaded = true;
          })

          this.http.post('https://api.forcar.com.my:3000/getusercar', { id: a.uid }).subscribe(b => {
            this.cars = b['data']
          })
        })
      } else {
        this.nav.navigateRoot('login', { animationDirection: 'back' });
      }
    })

    try {
      const geo = await Geolocation.checkPermissions();
      if (geo.location == 'denied' || geo.coarseLocation == 'denied') {
        Geolocation.requestPermissions();
      } else if (geo.location == 'granted' || geo.coarseLocation == 'granted') {
        Geolocation.getCurrentPosition().then(located => {
          this.coords.lat = located.coords.latitude;
          this.coords.lng = located.coords.longitude;
          this.updateLocation(this.coords.lat, this.coords.lng);
        })
      } else {
        Geolocation.requestPermissions().catch(err => { this.presentToast('bottom', '') });
      }
    } catch (error) {
      Geolocation.requestPermissions();
    }


    this.http.post(baseUrl + 'readbatterypartner', { latitude: this.coords.lat, longitude: this.coords.lng }).subscribe(res => {
      let data = res['data'];
      this.batteryNearby = data.length > 10 ? data.splice(0, 10) : data;
    })
    firebase.database().ref('batteryhub_id').once('value', data => {
      this.selectedVendor = data.val();
    })
  }

  ionViewDidLeave() {

    this.order = {}; this.details['remark'] = '';
    if (this.imgList.length) this.imgList = [];
  }

  async updateLocation(lat, lng) {
    const geocoder = new google.maps.Geocoder();
    await geocoder.geocode({ location: { lat: lat, lng: lng } }).then(res => {
      let getClosest = res['results'].filter(a => {
        return a['address_components'].length > 4
      })

      this.details['address'] = getClosest[0]['formatted_address'] || this.translate.instant('locale.Your location');
    });
  }

  searchedResult = [];
  searchMap(text) {
    let GoogleAutocomplete = new google.maps.places.AutocompleteService();

    return new Promise(resolve => {
      GoogleAutocomplete.getPlacePredictions({ input: text.target.value.toLowerCase(), componentRestrictions: { country: "my" }, fields: ['place_id', 'geometry', 'name'] },
        (predictions, status) => {
          if (status == 'OK') {
            resolve(this.searchedResult = predictions || []);
          }
        });
    })
  }

  async selectSearchedItem(place_id, place_name) {
    const geocoder = new google.maps.Geocoder();
    let coords = { lat: null, lng: null };

    await geocoder.geocode({ placeId: place_id }).then(res => {
      coords.lat = res.results[0].geometry.location.toJSON().lat;
      coords.lng = res.results[0].geometry.location.toJSON().lng;
    });

    this.searchedResult = [];
    this.details['address'] = place_name;
    this.coords.lat = coords.lat;
    this.coords.lng = coords.lng;
  }

  back() {
    this.nav.pop()
  }

  modalconfirmbattery = false;
  batteryNearby = [];
  confirmSend() {
    if (Object.values(this.details).filter(a => a != null).length >= 3 && this.details.address) {
      if (!this.imgList.length) {
        Swal.fire({
          heightAuto: false,
          icon: 'warning',
          showConfirmButton: false,
          timer: 2000,
          text: this.translate.instant('locale.Please upload battery image or other useful descriptions.'),
        })
      } else {
        this.modalconfirmbattery = true;
        // this.sendrequest();
      }
    } else {
      Swal.fire({
        heightAuto: false,
        icon: 'warning',
        showConfirmButton: false,
        timer: 700,
        text: this.translate.instant('locale.Please enter sucfficient details!'),
      })
    }
  }
  timerafterrequest;
  sendrequest() {
    if (this.selectedVendor) {
    Swal.fire({
      title: this.translate.instant('locale.Send request?'), icon: 'info', confirmButtonText: this.translate.instant('button.Confirm'), cancelButtonText: this.translate.instant('button.Cancel'), heightAuto: false,
    }).then(res => {
      if (res.isConfirmed) {

        this.timerafterrequest = setInterval(() => {
          if (!Swal.isVisible() && this.order['status'] == "Pending") {
            Swal.fire({
             
              heightAuto: false,
              text: this.translate.instant('locale.Seems like the vendor is not responding'),
              showCancelButton: true,
              reverseButtons: true,
              cancelButtonText: this.translate.instant('locale.Cancel Order'),
              confirmButtonText: this.translate.instant('locale.Wait')
            }).then(res => {
              if (res.isDismissed) {
                this.cancelRequest();
              }
            })
          }
        }, 90 * 1000)

        let temp = {
          userid: this.uid,
          car_detail: (this.details['plate'] + ',' + this.details['car']),
          remark: this.details['remark'],
          lat: this.coords.lat,
          long: this.coords.lng,
          address: this.details['address'],
          vendor_id: this.selectedVendor
        }

        if (this.imgList.length) {
          const promises = [];
          this.imgList.forEach((element, index) => {

            promises.push(new Promise((resolve) => {
              const file = new File([element.blob], `batteryorderimage${this.order.no}${index}.png`, { type: 'image/png' })
              const randomKey = Date.now().toString(36).substring(0, 5) + Math.random().toString(36).substr(2).substring(0, 4);

              let formData = new FormData();
              formData.append('file', file, file.name);
              formData.append("fileName", (randomKey + file.name));
              formData.append("folder", '');

              let imager = "data:image/jpeg;base64," + element.based;

              this.http.post('https://api.forcar.com.my:3000/upload', { image: imager, folder: 'forcar/batterysupport', userid: this.uid }).subscribe(async (link: any) => {
                let finalresult = await link['imageURL'];
                resolve(finalresult);
              })
            }));

          });

          Promise.all(promises).then((returnedimg) => {
            this.http.post(baseUrl + 'uploadOrderImage', { proof: JSON.stringify(returnedimg), no: this.order.no }).subscribe({
              next: (res) => {
                // this.imgList = [];
                this.imgList = returnedimg;
              },
              error: (err) => {
                console.log(err)
              }
            })
          })
        }

        this.http.post(baseUrl + 'requestbatterysupport', temp).subscribe(result => {
          this.selectedVendor = null;
          this.modalconfirmbattery = false;
          this.http.post(baseUrl + 'readbatteryorderstatus', { uid: this.uid }).subscribe(async order => {
            this.order = await order['data'];
            if (this.order.image && this.order.image.length) this.imgList = JSON.parse(this.order.image);
            this.socket.joinRoom('batteryno' + this.order['no']);
            this.socket.getSocket().on('batteryno' + this.order['no'], (res: any) => {
              if (res['status'] == 'Accepted') {
                if (this.timerafterrequest) clearInterval(this.timerafterrequest);
                if (Swal.isVisible) Swal.close();
                if (res['riderid']) {
                  this.order.riderid = res['riderid'];
                  this.http.post(baseUrl + 'readriderinformation', { riderid: res['riderid'] }).subscribe(rider => {
                    this.order.rider = rider['data'];
                  })
                }
              }

              if (res['status'] == 'Complete') {
                this.socket.leaveRoom('batteryno' + this.order['no']);
                if (this.destination) this.destination = null;
                if (this.marker) this.marker = null;
                if (this.riderlatlng) this.riderlatlng = null;

                Swal.fire({
                  heightAuto: false,
                  icon: 'success',
                  title: this.translate.instant('locale.Order completed'),
                  timer: 1200,
                  showConfirmButton: false
                })
              }

              if (res['status'] == 'Cancelled') {
                this.socket.leaveRoom('batteryno' + this.order['no']);
                Swal.fire({
                  heightAuto: false,
                  text: res['remark'] || this.translate.instant('locale.Cancelled by vendors due to technical issue'),
                 
                  didClose: () => {
                    this.order = {};
                    if (this.destination) this.destination = null;
                    if (this.marker) this.marker = null;
                    if (this.riderlatlng) this.riderlatlng = null;
                    if (this.details['remark']) this.details['remark'] = '';
                  }
                })
              } else {
                if (res['status']) {
                  this.order.status = res['status'];
                  this.order.timeline.push(res['timeline']);
                }
              }

              if (res['cart']) {
                this.order.total = res['cart']['total'];
                this.order.cart = res['cart']['cart'];
              }

              if (res['message'] == 'riderlatlng') {
                this.riderlatlng = { lat: res['lat'], lng: res['lng'] }
                this.pinpointrider(this.riderlatlng.lat, this.riderlatlng.lng);
              }

            })

          })

        })
      }
    })
    } else {
      Swal.fire({
        heightAuto: false,
        icon: 'warning',
        showConfirmButton: false,
        timer: 700,
        text: this.translate.instant('locale.Please enter sucfficient details!'),
      })
    }
  }

  cancelRequest() {
    Swal.fire({
      heightAuto: false,
      title: this.translate.instant('locale.Are you sure?'),
      text: this.translate.instant('locale.Your support is on the way'),
      showCancelButton: true,
      reverseButtons: true,
      icon: 'warning',
     
    }).then(res => {
      if (res.isConfirmed) {
        Swal.fire({
          heightAuto: false,
          title: this.translate.instant('locale.Enter your reason'),
          input: 'text',
          inputAttributes: {
            autocapitalize: 'off'
          },
         
          showLoaderOnConfirm: true,
          allowOutsideClick: () => !Swal.isLoading(),
          preConfirm: (reason) => {

            this.http.post(baseUrl + 'cancelbatteryorder', { orderid: this.order.no, from: this.order.name, remark: reason, riderid: this.order.riderid || null, userid: this.uid }).subscribe(res => {

              if (Swal.isVisible()) Swal.close;

              Swal.fire({
                title: this.translate.instant('locale.Cancelled'),
                icon: 'success',
                timer: 2000,
                showConfirmButton: false,
                heightAuto: false,
                didOpen: () => {
                  if (this.timerafterrequest) clearInterval(this.timerafterrequest);

                  this.socket.leaveRoom('batteryno' + this.order['no']);
                  this.order = {};
                  if (this.imgList) this.imgList = [];
                  if (this.destination) this.destination = null;
                  if (this.marker) this.marker = null;
                  if (this.riderlatlng) this.riderlatlng = null;
                }
              })
            })
            // return fetch(`//api.github.com/users/${login}`)
            //   .then(response => {
            //     if (!response.ok) {
            //       throw new Error(response.statusText)
            //     }
            //     return response.json()
            //   })
            //   .catch(error => {
            //     Swal.showValidationMessage(
            //       `Request failed: ${error}`
            //     )
            //   })
          },
        })
      }
    })

  }

  imgParser(x) {
    return JSON.parse(x)[0]?.['name'] || 'assets/emptygarage.jpg';
  }

  calcdis(x, y) {
    const cx = this.coords.lat;
    const cy = this.coords.lng;

    if (x && y) {
      if ((Math.sqrt((y - cy) * (y - cy) + (x - cx) * (x - cx)) * 111 * 1000) < 1000) {
        return Math.round((Math.sqrt((y - cy) * (y - cy) + (x - cx) * (x - cx)) * 111 * 1000 / 50) * 50).toString() + ' m';
      }
      else if ((Math.sqrt((y - cy) * (y - cy) + (x - cx) * (x - cx)) * 111 * 1000) >= 1000 &&
        (Math.sqrt((y - cy) * (y - cy) + (x - cx) * (x - cx)) * 111 * 1000) < 100000) {
        return ((Math.sqrt((y - cy) * (y - cy) + (x - cx) * (x - cx)) * 111 * 1000) / 1000).toFixed(1) + ' km';
      } else {
        return '> 100 km';
      }
    } else {
      return 'N/A';
    }

  }

  toUpper() {
    this.details['plate'] = this.details['plate'].toUpperCase();
  }

  generateCarDetail() {
    let filter = this.cars.find(a => a.carplate == this.details['plate']);
    let brand = filter["brand_name"] || '';
    let model = filter["model"] || '';
    let year = filter["year"] || '';
    let color = filter["color"] || '';
    let carDetail = [brand, model, year, color].join(' ');
    this.details['car'] = carDetail;
    // this.details['car'] = filter['brand_name'] || '' + ' ' + filter['model'] + ', ' + filter['year'] + ', ' + filter['color'];

  }

  categories = [];
  changeSegment() {
    this.mycar = !this.mycar
    if (this.details['plate']) this.details['plate'] = null;
    if (this.details['car']) this.details['car'] = null;
    if (!this.categories.length && !this.mycar) {
      this.http.get('https://api.forcar.com.my:3000/getalltruecarcate').subscribe(b => {
        this.categories = b['data'];
      })
    }
  }

  brandname = '';
  modelname = '';
  modellist = [];

  async selector() {
    const modal = await this.modalCtrl.create({
      component: SelectorPage,
      componentProps: { array: this.categories, isbrand: false }
    });
    await modal.present();
    const { data } = await modal.onWillDismiss();
    if (data) {
      this.brandname = data.value.name;
      this.modellist = data.value.model || []
      this.modellist.push('Others');
      if (this.modelname) {
        this.modelname = '';
      }
    }
  }

  async selector2() {
    const modal = await this.modalCtrl.create({
      component: SelectorPage,
      componentProps: { array: this.modellist, isbrand: true }
    });
    await modal.present();
    const { data } = await modal.onWillDismiss();
    if (data) {
      this.modelname = data.value;
      let carDetail = [this.brandname, this.modelname].join(' ');
      this.details['car'] = carDetail;
    }
  }

  openmodalmap = false;
  pinpoint = L.icon({
    iconUrl: '../../assets/icon/pinpoint.png',
    iconSize: [50, 50],
  });

  current = L.icon({
    iconUrl: '../../assets/icon/current.png',
    iconSize: [30, 30],
  });

  checkAccess() {
    return new Promise((resolve, reject) => {
      this.http.get(baseUrl + 'callmap').subscribe((res: any) => {
        if (res['status']) {
          resolve(true)
        }
      }, error => {
        if (error.status == 429) {
          reject(false)
          this.presentToast('bottom', error.statusText)
        }
      })
    })
  }

  async presentToast(position: 'top' | 'middle' | 'bottom', message: string) {
    const toast = await this.toastController.create({
      message: this.translate.instant('locale.Error loading map') + message,
      duration: 1500,
      position: position,
    });

    await toast.present();
  }

  map;
  async initMap() {
    this.openmodalmap = true;
    const canrequest = await Geolocation.checkPermissions();
    if (Object.values(canrequest).every(a => a == 'granted')) {

      if (this.map) {
        this.map.invalidateSize();
      } else {
        let success = await this.checkAccess();
        if (success) {
          let layer = L.tileLayer('https://cartodb-basemaps-{s}.global.ssl.fastly.net/light_all/{z}/{x}/{y}.png?api_key=' + mapKey, {
            maxZoom: 18,
            minZoom: 3,
            attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          });
          this.map = L.map('map', { minZoom: 7, maxZoom: 18, zoomControl: false, rotate: true, rotateControl: { closeOnZeroBearing: true }, bearing: 0, compassBearing: false, touchRotate: true, layers: [layer], shiftKeyRotate: true, }).setView([this.order.latitude || 0, this.order.longitude || 0], 7);

        }
      }

      this.updateUserCurrentMarker(this.order.latitude || 0, this.order.longitude || 0);
      if (this.riderlatlng) this.pinpointrider(this.riderlatlng.lat || 0, this.riderlatlng.lng || 0)
    } else {
      await Geolocation.requestPermissions();
      this.initMap();
    }
  }
  marker;
  destination;
  updateUserCurrentMarker(x: any, y: any) {
    if (this.marker) {
      this.marker.setLatLng([x, y], { icon: this.pinpoint, autoPan: true });
    }
    else {
      this.marker = L.marker([x, y], { icon: this.current }).addTo(this.map);
    }

  }

  riderlatlng
  pinpointrider(x: any, y: any) {
    if (this.destination && this.map) {
      this.destination.setLatLng([x, y], { icon: this.pinpoint, autoPan: true });
    } else if (!this.destination && this.map) {
      this.destination = L.marker([x, y], { icon: this.pinpoint, autoPan: true }).addTo(this.map);
    }
  }

  async gotoCurrentLocation() {
    let data = await Geolocation.getCurrentPosition({ enableHighAccuracy: true });
    this.map.flyTo([data.coords.latitude, data.coords.longitude]);
    this.map.setBearing(0);
  }

  async presentActionSheet() {
    const actionSheet = await this.actionSheetCtrl.create({
      buttons: [
        {
          text: this.translate.instant('locale.Call'),
          data: {
            action: 'Call',
          },
        },
        {
          text: 'Whatsapp',
          data: {
            action: 'Whatsapp',
          },
        },
        {
          text: this.translate.instant('locale.Cancel'),
          role: 'cancel',
          data: {
            action: 'cancel',
          },
        },
      ],
    });

    await actionSheet.present();

    const result = await actionSheet.onDidDismiss();
    if (result['data']) {
      if (result['data']['action'] == 'Call') {
        this.phonecall(this.order.rider.phone);
      }
      if (result['data']['action'] == 'Whatsapp') {
        this.whatsapp(this.order.rider.phone);
      }
    }
  }

  phonecall(x: any) {
    window.open(`tel:${x}`, '_system')
  }

  whatsapp(x: any) {
    // let holder = JSON.parse(JSON.stringify(x)).substring(0, 4) == "http" ? x : "https://" + x
    let holder = `https://wa.me/+${x}?text=Hello ${this.order.rider.name}, this is ${this.order.name} requested Battery Support!`;
    // + this.vendor.phone;
    this.safariViewController.isAvailable()
      .then((available: boolean) => {
        if (available) {
          this.safariViewController.show({
            url: holder,
            transition: 'curl',
            enterReaderModeIfAvailable: true,
          })
        } else {
          window.open(holder);
        }
      }
      ).catch(a => {
        window.open(holder);
      });
  }

  writeToClipboard = async () => {
    const link = 'https://batteryadmin.web.app/orderchecker'
    await Clipboard.write({
      url: link + "?no=" + this.order.no
    });


    const { type, value } = await Clipboard.read();

    const toast = await this.toastController.create({
      message: this.translate.instant("locale.Copied to clipboard"),
      duration: 1500,
      position: 'bottom',
    });

    await toast.present();
  };

  readUserBatteryHistory() {
    this.nav.navigateForward('batteryhistory', { queryParams: { id: this.uid } });
  }

  toggleCamera: boolean = true;
  imgList = [];
  // async uploadPhoto() {
  //   defineCustomElements(window);
  //   const image = await Camera.getPhoto({
  //     quality: 100,
  //     allowEditing: false,
  //     resultType: CameraResultType.Base64,
  //     source: CameraSource.Prompt,
  //     promptLabelHeader: 'Upload Photo',
  //     promptLabelPicture: 'Camera',
  //     promptLabelPhoto: 'Choose from album',
  //     promptLabelCancel: 'Cancel',
  //   })
  //   let imageBase64 = image.base64String;
  //   let imageBlobed = base64StringToBlob(imageBase64, 'image/png');
  //   this.imgList.push({ blob: imageBlobed, based: imageBase64, done: null });

  //   let parent = document.getElementById('listofimager');

  //   let div = document.createElement('div') as HTMLElement;
  //   div.style.backgroundColor = '#C8DEFF';
  //   div.style.height = 'calc((100vw - 100px) / 3)';
  //   div.style.borderRadius = '12px';
  //   div.style.overflow = 'hidden';
  //   div.style.position = 'relative';

  //   let imger = document.createElement('img');
  //   imger.style.width = '100%';
  //   imger.style.height = '100%';
  //   imger.style.objectFit = 'cover';
  //   imger.src = URL.createObjectURL(imageBlobed);
  //   imger.onload = () => {
  //     URL.revokeObjectURL(imger.src)
  //   }

  //   // let close = document.createElement('ion-icon') as HTMLElement;
  //   // close.style.position = 'absolute';
  //   // close.style.right = '0px';
  //   // close.style.top = '0px';
  //   // close.setAttribute('name', 'trash');

  //   div.appendChild(imger);
  //   // div.appendChild(close);
  //   parent.appendChild(div);
  // }

  closeToggle() {
    // this.toggleCamera = false;
    let div = document.getElementById('listofimager').children as HTMLCollection;
    for (let index = 0; index < div.length; index++) {
      if (index != 0) {
        div[index].remove();
      }
    }
    this.imgList = [];
  }

  imgcheckerbaby(x) {
    if (x.blob) {
      return null;
    }
    return x;
  }
}