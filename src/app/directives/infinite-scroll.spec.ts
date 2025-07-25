import { InfiniteScrollDirective } from './infinite-scroll';

describe('InfiniteScrollDirective', () => {
  it('should create an instance', () => {
    const mockElementRef = { nativeElement: document.createElement('div') } as any;
    const directive = new InfiniteScrollDirective(mockElementRef);
    expect(directive).toBeTruthy();
  });
});
