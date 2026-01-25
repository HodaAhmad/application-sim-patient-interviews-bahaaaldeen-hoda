import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ChatSessionService } from './chat-session.service';

describe('ChatSessionService', () => {
  let service: ChatSessionService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(ChatSessionService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('starts a session with an initial assistant message', () => {
    service.startSession('en', 'happy');

    const req = httpMock.expectOne('http://localhost:3001/api/chat');
    expect(req.request.method).toBe('POST');

    req.flush({ reply: 'Hello.' });

    const msgs = service.messages();
    expect(msgs.length).toBe(1);
    expect(msgs[0].role).toBe('assistant');
    expect(msgs[0].content).toContain('Hello.');
  });

  it('appends user message then assistant reply', () => {
    service.startSession('en', 'happy');
    httpMock.expectOne('http://localhost:3001/api/chat').flush({ reply: 'Hi.' });

    service.sendUserMessage('Test');
    const req2 = httpMock.expectOne('http://localhost:3001/api/chat');
    req2.flush({ reply: 'OK.' });

    expect(service.messages().some((m) => m.role === 'user' && m.content === 'Test')).toBe(true);
    expect(
      service.messages().some((m) => m.role === 'assistant' && m.content.includes('OK.')),
    ).toBe(true);
  });
});
