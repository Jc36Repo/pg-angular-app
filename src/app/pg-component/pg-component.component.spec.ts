import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PgComponentComponent } from './pg-component.component';

describe('PgComponentComponent', () => {
  let component: PgComponentComponent;
  let fixture: ComponentFixture<PgComponentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PgComponentComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PgComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
