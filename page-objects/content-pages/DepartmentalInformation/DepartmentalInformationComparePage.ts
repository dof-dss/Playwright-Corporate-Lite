import { Page, expect } from '@playwright/test';
import { TestSteps } from '@poms/base-pages/TestSteps';
import { TestSetUpData, TestData } from '../../../test-data/TestDataObject';

export class DepartmentalInformationComparePage
{
  private readonly testSteps: TestSteps;

  constructor(
    private readonly page: Page,
    _testSetUpData: typeof TestSetUpData,
    private readonly testData: typeof TestData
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
    await this.testSteps.LogInfo('Verifying "New" was removed and "Edited" was added to the title');
    await expect(title.locator('del')).toHaveText('New');
    await expect(title.locator('ins')).toHaveText('Edited');

    const managementAndStructure = comparison.locator(':scope > div > p');
    await this.testSteps.LogInfo('Verifying "new" was removed and "edited" was added to Management and structure');
    await expect(managementAndStructure.locator('del')).toHaveText(/^\s*new\s*$/i);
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

    await this.testSteps.LogInfo(`Verifying "new" was removed and "edited" was added to "${label}"`);
    await expect(field.locator('del')).toHaveText(/^\s*new\s*$/i);
    await expect(field.locator('ins')).toHaveText(/^\s*edited\s*$/i);
  }

  private async verifyChangedLink(label: string)
  {
    const comparison = this.page.getByRole('main').locator('.diff-responsive-table-wrapper');
    const field = comparison.getByText(label, { exact: true }).locator('..');

    await this.testSteps.LogInfo(`Verifying removed and added links are shown in "${label}"`);
    await this.testSteps.LogInfo(`Verifying "${this.testData.DepartmentalInformation.socialURL}" was removed from "${label}"`);
    await expect(field.locator('del a')).toContainText(this.testData.DepartmentalInformation.socialURL);
    await this.testSteps.LogInfo(`Verifying "${this.testData.DepartmentalInformation.socialURLEdited}" was added for "${label}"`);
    await expect(field.locator('ins a')).toContainText(this.testData.DepartmentalInformation.socialURLEdited);
  }
}
