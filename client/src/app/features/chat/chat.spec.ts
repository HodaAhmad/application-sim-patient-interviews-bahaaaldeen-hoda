import { TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { Chat } from './chat';

describe('Chat', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Chat],
      providers: [
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              paramMap: {
                get: (key: string) => {
                  if (key === 'lang') return 'en';
                  if (key === 'mood') return 'happy';
                  return null;
                },
              },
            },
          },
        },
      ],
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(Chat);
    const component = fixture.componentInstance;
    expect(component).toBeTruthy();
  });
});
