import { expect } from "@playwright/test";
import { BasePage } from "./BasePage";

export class ChooseProfilePage extends BasePage {
  _url = "/choose-profile";
  _title = "I am...";

  get candidateOption() {
    return this.page.getByRole("link", { name: /Candidate/ });
  }

  get recruiterOption() {
    return this.page.getByRole("link", { name: /Recruiter/ });
  }

  async assertProfileOptionsVisible() {
    await this.step("Assert profile options are displayed", async () => {
      await expect(this.candidateOption).toBeVisible();
      await expect(this.candidateOption).toContainText(
        "hunting for interesting job offers",
      );
      await expect(this.recruiterOption).toBeVisible();
      await expect(this.recruiterOption).toContainText("hiring talent");
    });
  }

  async chooseRecruiter() {
    await this.step('Choose "Recruiter" profile', async () => {
      await this.recruiterOption.click();
    });
  }

  async chooseCandidate() {
    await this.step('Choose "Candidate" profile', async () => {
      await this.candidateOption.click();
    });
  }
}
