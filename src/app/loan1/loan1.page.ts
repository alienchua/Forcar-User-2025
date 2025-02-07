import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { NavController, ModalController } from '@ionic/angular';
import { TranslateService } from '@ngx-translate/core';
import firebase from 'firebase';
import Swal from 'sweetalert2';
import { Loan2Page } from '../loan2/loan2.page';
import { ActivatedRoute } from '@angular/router';
import { LoanDocumentPage } from '../loan-document/loan-document.page';

@Component({
  selector: 'app-loan1',
  templateUrl: './loan1.page.html',
  styleUrls: ['./loan1.page.scss'],
  standalone: false
})
export class Loan1Page implements OnInit {

  constructor(
    private nav: NavController,
    private translate: TranslateService,
    private http: HttpClient,
    private modalCtrl: ModalController,
    private actRoute: ActivatedRoute,
  ) { }

  user;
  monthIncome: number;
  inProcess: boolean = false;
  isApprove: boolean = false;
  loaded: boolean = false;
  limit;
  requestAmount;
  id;
  requiredInputLoan;

  tabs = '1'

  applications = [] as any;
  register = {} as any;
  lastrepayment = {} as any;
  
  ngOnInit() {
    this.actRoute.queryParams.subscribe(a => {
      this.requestAmount = Math.ceil(parseInt(a['value']));
      this.id = a['id'];
    });

    firebase.auth().onAuthStateChanged(res => {
      if (res.uid) {
        this.http.post('https://api.forcar.com.my:3000/getuser', { id: res.uid }).subscribe(a => {
          this.user = a['data'];
        })
        this.http.post('https://api.forcar.com.my:3000/readuserpreapproval', { uid: res.uid }).subscribe(a => {
          this.register = a['data'];
          if (a['data']) {
            if (a['data']['status'] == 'Pending') {
              this.inProcess = true;
            }
            if (a['data']['status'] == 'Accept') {
              this.isApprove = true;
              this.limit = a['data']['approvedlimit'];
              this.requiredInputLoan = a['data'];
            }
          }
          this.loaded = true;
        })

        this.http.post('https://api.forcar.com.my:3000/readuserapplication', { uid: res.uid }).subscribe(a => {
          this.applications = a['data']
          this.lastrepayment = this.applications.find(a => a.status == 'Approved')
        })
      }
    })
  }

  toLoan2() {
    if (this.monthIncome) {
      this.openModal();
    } else {
      Swal.fire({
        title: this.translate.instant('locale.Input must be filled!'),
        heightAuto: false,
        timer: 700,
        icon: 'error',
        showConfirmButton: false
      })
    }
    // this.nav.navigateForward('loan2')
  }

  navto(x) {
    this.nav.navigateForward(x)
  }

  async documents() {
    const modal = await this.modalCtrl.create({
      component: LoanDocumentPage,
      componentProps: {
        amount: this.requestAmount,
        id: this.id,
        userinfo: this.user, monthIncome: this.monthIncome,
        requiredInputPrevious: this.requiredInputLoan, requestAmount: this.requestAmount
      }
    });

    modal.present();

    const { data, role } = await modal.onWillDismiss();

    console.log(data, role)
    if (role == 'confirm' && data != null) {
      if (!this.isApprove) {
        this.inProcess = true;
      }
    }
  }

  async openModal() {
    const modal = await this.modalCtrl.create({
      component: Loan2Page,
      componentProps: {
        amount: this.requestAmount,
        id: this.id,
        userinfo: this.user, monthIncome: this.monthIncome,
        requiredInputPrevious: this.requiredInputLoan, requestAmount: this.requestAmount
      }
    });

    modal.present();

    const { data, role } = await modal.onWillDismiss();

    console.log(data, role)
    if (role == 'confirm' && data != null) {
      if (!this.isApprove) {
        this.inProcess = true;
      }
    }
  }

  back() {
    this.nav.pop()
  }

}
