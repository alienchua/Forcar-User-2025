import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { ForsupportemergencycallPage } from './forsupportemergencycall.page';

describe('ForsupportemergencycallPage', () => {
  let component: ForsupportemergencycallPage;
  let fixture: ComponentFixture<ForsupportemergencycallPage>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ ForsupportemergencycallPage ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(ForsupportemergencycallPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
