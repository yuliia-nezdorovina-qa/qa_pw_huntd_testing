import { expect } from "@playwright/test";
import { testStep } from "../../common/helpers/pw";

export class BaseComponent {
  constructor(page, root, userId = 0) {
    this.page = page;
    this.root = root;
    this.userId = userId;
    this.children = [];
  }

  async step(title, stepToRun) {
    return await testStep(title, stepToRun, this.userId);
  }

  addChild(component) {
    this.children.push(component);
    return component;
  }

  async assertVisible() {
    await expect(this.root).toBeVisible();
    for (const child of this.children) {
      await child.assertVisible();
    }
  }
}
