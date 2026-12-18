import { Page, Locator } from '@playwright/test';
import { TestSteps } from '@poms/base-pages/TestSteps';
import { expect } from '@playwright/test';
import { CreatePages } from '../../base-pages/CreatePages';
import { TestSetUpData, TestData } from '../../../test-data/TestDataObject';

export class DepartmentalInformationNodePage
{
    // logging
    private readonly testSteps: TestSteps;

    // constructor
    constructor(
        private readonly page: Page,
        // isolated instances of test data 
        private testSetUpData: typeof TestSetUpData,
        private testData: typeof TestData
    )
    {
        // logging isolated instance
        this.testSteps = new TestSteps();
    }

    // -------------------- URL CHECK --------------------

    // check url after saving create departmental information
    async departmentalInformationNodeURLCheck()
    {
        const slug = this.testSetUpData.contentTitleforTest.contentTitle.trim().replace(/\s*-\s*/g, '-').replace(/\s+/g, '-').toLowerCase();
        const escapeRegex = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

        await this.testSteps.LogInfo(`Verifying the departmental information URL for "${slug}" with an optional suffix and trailing path, or a /node/ URL`);
        await expect(this.page).toHaveURL(
            new RegExp(`^${escapeRegex(this.testSetUpData.urlForTest.url)}/(?:(?:department-information/)?${escapeRegex(slug)}(?:-[^/?#]+)?(?:/[^?#]*)?|node/.+)(?:[?#].*)?$`)
        );
    }

    // -------------------- Verify Departmental Information methods --------------------

    //verify departmental information method
    async verifyDepartmentalInformation()
    {
        // verify title
        await this.testSteps.LogInfo(`Verifying title "${this.testData.DepartmentalInformation.title}" is visible`);
        await expect(this.page.getByRole('heading', { level: 1 })).toHaveText(this.testData.DepartmentalInformation.title);

        await this.testSteps.LogInfo(`Verifying Management and structure "${this.testData.DepartmentalInformation.managementAndStructure}" is visible`);
        await expect(this.page.getByText(this.testData.DepartmentalInformation.managementAndStructure)).toBeVisible();

        await this.verifyMap();

    }


    //verify edited departmental information method
    async verifyEditedDepartmentalInformation()
    {
        // verify title
        await this.testSteps.LogInfo(`Verifying title "${this.testSetUpData.contentTitleforTest.contentTitle}" is visible`);
        await expect(this.page.getByRole('heading', { level: 1, exact: true })).toHaveText(this.testData.DepartmentalInformation.titleEdited);

        await this.testSteps.LogInfo(`Verifying Edited Management and structure "${this.testData.DepartmentalInformation.managementAndStructureEdited}" is visible`);
        await expect(this.page.getByText(this.testData.DepartmentalInformation.managementAndStructureEdited)).toBeVisible();

        await this.verifyMap();
    }

    async verifyMap()
    {
        await this.testSteps.LogInfo('Verifying the map is visible');
        const mapFrame = this.page.locator('iframe[src^="https://www.google.com/maps/embed/"]');
        await mapFrame.scrollIntoViewIfNeeded();
        await expect(mapFrame.contentFrame().locator('#mapDiv')).toBeVisible();
    }
}
