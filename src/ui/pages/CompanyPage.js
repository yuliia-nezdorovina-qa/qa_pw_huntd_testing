import { BasePage } from "./BasePage";

export class CompanyPage extends BasePage {
  constructor(page, slug, userId = 0) {
    super(page, userId);
    this._url = `/jobs/company/${slug}`;
    this._title = `Web3 jobs at ${slug}`;
  }
}
