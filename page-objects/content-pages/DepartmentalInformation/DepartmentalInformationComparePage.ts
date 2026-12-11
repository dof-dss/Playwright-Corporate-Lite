import { Page, expect } from '@playwright/test';
import { TestSteps } from '@poms/base-pages/TestSteps';
import { TestSetUpData, TestData } from '../../../test-data/TestDataObject';

export class DepartmentalInformationComparePage
{
  private readonly testSteps: TestSteps;

  constructor(
    private readonly page: Page,
    _testSetUpData: typeof TestSetUpData,
    _testData: typeof TestData
  )
  {
    this.testSteps = new TestSteps();
  }

  async departmentalInformationComparePageURLCheck()
  {
    await this.testSteps.LogInfo('Verifying URL is a visual inline revision comparison');
    await expect(this.page).toHaveURL(
      /\/node\/\d+\/revisions\/view\/\d+\/\d+\/visual_inline(?:\?[^#]*)?(?:#.*)?$/
    );
  }

  async verifyCompareDepartmentalInformation()
  {
    const comparison = this.page.getByRole('main').locator('.diff-responsive-table-wrapper');

    const title = comparison.locator('h2 a span');
    await this.testSteps.LogInfo('Verifying "Edited" text has been added to the title');
    await expect(title.locator('ins')).toHaveText('Edited');

    const managementAndStructure = comparison.locator(':scope > div > p');
    await this.testSteps.LogInfo('Verifying "edited" text has been added to Management and structure');
    await expect(managementAndStructure.locator('ins')).toHaveText(/^\s*edited\s*$/i);

    await this.verifyChangedField('Access to information');
    await this.verifyChangedField('Contact information');

    for (const label of ['facebook URL', 'flickr URL', 'linkedin URL', 'twitter URL', 'youtube URL'])
    {
      await this.verifyChangedLink(label);
    }
  }

  private async verifyChangedField(label: string)
  {
    const comparison = this.page.getByRole('main').locator('.diff-responsive-table-wrapper');
    const field = comparison.getByText(label, { exact: true }).locator('..');

    await this.testSteps.LogInfo(`Verifying "edited" text has been added to "${label}"`);
    await expect(field.locator('ins')).toHaveText(/^\s*edited\s*$/i);
  }

  private async verifyChangedLink(label: string)
  {
    const comparison = this.page.getByRole('main').locator('.diff-responsive-table-wrapper');
    const field = comparison.getByText(label, { exact: true }).locator('..');

    await this.testSteps.LogInfo(`Verifying removed and added links are shown in "${label}"`);
    await expect(field.locator('del a')).toBeVisible();
    await expect(field.locator('ins a')).toBeVisible();
  }
}
