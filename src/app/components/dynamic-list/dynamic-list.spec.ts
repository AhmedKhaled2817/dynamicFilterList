import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DynamicList } from './dynamic-list';

describe('DynamicList', () => {
  let component: DynamicList;
  let fixture: ComponentFixture<DynamicList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DynamicList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DynamicList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
