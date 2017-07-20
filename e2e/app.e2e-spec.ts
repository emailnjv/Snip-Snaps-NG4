import { SnipSnapsPage } from './app.po';

describe('snip-snaps App', () => {
  let page: SnipSnapsPage;

  beforeEach(() => {
    page = new SnipSnapsPage();
  });

  it('should display welcome message', () => {
    page.navigateTo();
    expect(page.getParagraphText()).toEqual('Welcome to app!');
  });
});
