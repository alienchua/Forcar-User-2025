import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { ForsupporttowingcallPage } from './forsupporttowingcall.page';

describe('ForsupporttowingcallPage', () => {
  let component: ForsupporttowingcallPage;
  let fixture: ComponentFixture<ForsupporttowingcallPage>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ ForsupporttowingcallPage ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(ForsupporttowingcallPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
