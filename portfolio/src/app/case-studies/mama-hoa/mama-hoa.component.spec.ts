import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MamaHoa } from './mama-hoa.component';

describe('MamaHoa', () => {
  let component: MamaHoa;
  let fixture: ComponentFixture<MamaHoa>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MamaHoa],
    }).compileComponents();

    fixture = TestBed.createComponent(MamaHoa);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
