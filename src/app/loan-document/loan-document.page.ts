import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ModalController, NavParams } from '@ionic/angular';
import { TranslateService } from '@ngx-translate/core';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-loan-document',
  templateUrl: './loan-document.page.html',
  styleUrls: ['./loan-document.page.scss'],
  standalone: false
})
export class LoanDocumentPage implements OnInit {
  constructor(
    private modalCtrl: ModalController,
    private translate: TranslateService,
    private http: HttpClient,
  ) { }

  userinfo;
  indexer = 0;
  monthIncome;
  requiredInput = {
    refercontact1: {} as any,
    refercontact2: {} as any,
  } as any;
  isAgreed: boolean = false;
  isFocus: boolean = false;
  requiredInputPrevious

  amount;
  id;

  ngOnInit() {

    if (this.userinfo.email2) {
      this.requiredInput['email'] = this.userinfo['email2'];
    }

    if (this.monthIncome) {
      this.requiredInput['monthly_income'] = this.monthIncome;
    }

    if (this.requiredInputPrevious) {
      this.requiredInput = this.requiredInputPrevious;
    }
  }

  cancel() {
    return this.modalCtrl.dismiss('pressed cancel', 'cancel');
  }

  next() {
    if (this.indexer == 0) {
      if (Object.keys(this.requiredInput).length < 6) {
        Swal.fire({
          title: this.translate.instant('locale.Input must be filled!'),
          heightAuto: false,
          showConfirmButton: false,
          timer: 700,
          icon: 'error'
        })
      } else {
        setTimeout(() => {
          this.indexer = 1;
        }, 100);
      }
    }

    if (this.indexer == 1) {
      if (Object.keys(this.requiredInput).length < 11) {
        Swal.fire({
          title: this.translate.instant('locale.Input must be filled!'),
          heightAuto: false,
          showConfirmButton: false,
          timer: 700,
          icon: 'error'
        })
      } else {
        setTimeout(() => {
          this.indexer = 2;
        }, 100);
      }
    }

    if (this.indexer == 2) {
      if (Object.keys(this.requiredInput).length < 11 || !this.isAgreed || Object.keys(this.requiredInput.refercontact1).length < 3 || Object.keys(this.requiredInput.refercontact2).length < 3) {
        Swal.fire({
          title: this.translate.instant('locale.Input must be filled!'),
          heightAuto: false,
          showConfirmButton: false,
          timer: 700,
          icon: 'info'
        })
      } else {
        this.http.post('https://api.forcar.com.my:3000/insertpreapproval', {
          address: this.requiredInput['address'],
          companyAddress: this.requiredInput['company_address'],
          companyContact: this.requiredInput['company_contact'],
          companyName: this.requiredInput['company_name'],
          email: this.requiredInput['email'],
          empPosition: this.requiredInput['emp_position'],
          maritalStatus: this.requiredInput['marital_status'],
          monthIncome: this.requiredInput['monthly_income'],
          referenceContact1: JSON.stringify(this.requiredInput['refercontact1']),
          referenceContact2: JSON.stringify(this.requiredInput['refercontact2']),
          yearExp: this.requiredInput['year_exp'], uid: this.userinfo.id,
          order_id: this.id || null,
          amount: this.amount || null
        }).subscribe(a => {
          console.log(a)
          if (a['success']) {
            Swal.fire({
              heightAuto: false,
              icon: 'success',
              text: this.translate.instant('locale.Your loan is currently pending for approval'),
              timer: 1600,
              showConfirmButton: false,
              didClose: () => {
                this.confirm();
              }
            })
          }
        })

      }
    }
  }

  confirm() {
    return this.modalCtrl.dismiss(this.requiredInput, 'confirm');
  }

}
