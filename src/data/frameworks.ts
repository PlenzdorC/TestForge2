import { Framework, Library, Step } from '../types';

export const frameworks: Framework[] = [
  {
    id: 'selenium',
    name: 'Selenium WebDriver',
    description: 'Browser automation framework'
  },
  {
    id: 'playwright',
    name: 'Playwright',
    description: 'Modern end-to-end testing'
  },
  {
    id: 'cypress',
    name: 'Cypress',
    description: 'JavaScript E2E testing framework'
  },
  {
    id: 'puppeteer',
    name: 'Puppeteer',
    description: 'Node.js headless Chrome automation'
  }
];

export const standardLibraries: Library[] = [
  {
    id: 'selenium-web',
    name: 'Web Actions',
    frameworkId: 'selenium',
    isStandard: true,
    steps: [
      {
        id: 'selenium-navigate',
        name: 'Navigate to URL',
        description: 'Navigate to a specific URL',
        category: 'Navigation',
        parameters: [
          {
            id: 'url',
            name: 'URL',
            type: 'string',
            required: true
          }
        ],
        code: {
          java: 'driver.get("{{url}}");',
          typescript: 'await driver.get("{{url}}");',
          cucumber: 'When I navigate to "{{url}}"'
        }
      },
      {
        id: 'selenium-click',
        name: 'Click Element',
        description: 'Click on an element',
        category: 'Interaction',
        parameters: [
          {
            id: 'selector',
            name: 'Selector',
            type: 'selector',
            required: true
          }
        ],
        code: {
          java: 'driver.findElement(By.cssSelector("{{selector}}")).click();',
          typescript: 'await driver.findElement(By.css("{{selector}}")).click();',
          cucumber: 'When I click on "{{selector}}"'
        }
      },
      {
        id: 'selenium-type',
        name: 'Type Text',
        description: 'Type text into an input field',
        category: 'Interaction',
        parameters: [
          {
            id: 'selector',
            name: 'Selector',
            type: 'selector',
            required: true
          },
          {
            id: 'text',
            name: 'Text',
            type: 'string',
            required: true
          }
        ],
        code: {
          java: 'driver.findElement(By.cssSelector("{{selector}}")).sendKeys("{{text}}");',
          typescript: 'await driver.findElement(By.css("{{selector}}")).sendKeys("{{text}}");',
          cucumber: 'When I type "{{text}}" into "{{selector}}"'
        }
      },
      {
        id: 'selenium-assert-text',
        name: 'Assert Text',
        description: 'Verify element contains text',
        category: 'Assertion',
        parameters: [
          {
            id: 'selector',
            name: 'Selector',
            type: 'selector',
            required: true
          },
          {
            id: 'expectedText',
            name: 'Expected Text',
            type: 'string',
            required: true
          }
        ],
        code: {
          java: 'String actualText = driver.findElement(By.cssSelector("{{selector}}")).getText();\nassertEquals("{{expectedText}}", actualText);',
          typescript: 'const actualText = await driver.findElement(By.css("{{selector}}")).getText();\nexpect(actualText).toBe("{{expectedText}}");',
          cucumber: 'Then I should see "{{expectedText}}" in "{{selector}}"'
        }
      },
      {
        id: 'selenium-wait',
        name: 'Wait for Element',
        description: 'Wait for element to be visible',
        category: 'Wait',
        parameters: [
          {
            id: 'selector',
            name: 'Selector',
            type: 'selector',
            required: true
          },
          {
            id: 'timeout',
            name: 'Timeout (seconds)',
            type: 'number',
            defaultValue: 10,
            required: false
          }
        ],
        code: {
          java: 'WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds({{timeout}}));\nwait.until(ExpectedConditions.visibilityOfElementLocated(By.cssSelector("{{selector}}")));',
          typescript: 'await driver.wait(until.elementLocated(By.css("{{selector}}")), {{timeout}} * 1000);',
          cucumber: 'Then I wait for "{{selector}}" to be visible'
        }
      }
    ]
  },
  {
    id: 'playwright-web',
    name: 'Web Actions',
    frameworkId: 'playwright',
    isStandard: true,
    steps: [
      {
        id: 'playwright-navigate',
        name: 'Navigate to URL',
        description: 'Navigate to a specific URL',
        category: 'Navigation',
        parameters: [
          {
            id: 'url',
            name: 'URL',
            type: 'string',
            required: true
          }
        ],
        code: {
          java: 'page.navigate("{{url}}");',
          typescript: 'await page.goto("{{url}}");',
          cucumber: 'When I navigate to "{{url}}"'
        }
      },
      {
        id: 'playwright-click',
        name: 'Click Element',
        description: 'Click on an element',
        category: 'Interaction',
        parameters: [
          {
            id: 'selector',
            name: 'Selector',
            type: 'selector',
            required: true
          }
        ],
        code: {
          java: 'page.click("{{selector}}");',
          typescript: 'await page.click("{{selector}}");',
          cucumber: 'When I click on "{{selector}}"'
        }
      },
      {
        id: 'playwright-fill',
        name: 'Fill Input',
        description: 'Fill text into an input field',
        category: 'Interaction',
        parameters: [
          {
            id: 'selector',
            name: 'Selector',
            type: 'selector',
            required: true
          },
          {
            id: 'text',
            name: 'Text',
            type: 'string',
            required: true
          }
        ],
        code: {
          java: 'page.fill("{{selector}}", "{{text}}");',
          typescript: 'await page.fill("{{selector}}", "{{text}}");',
          cucumber: 'When I fill "{{selector}}" with "{{text}}"'
        }
      },
      {
        id: 'playwright-assert-text',
        name: 'Assert Text',
        description: 'Verify element contains text',
        category: 'Assertion',
        parameters: [
          {
            id: 'selector',
            name: 'Selector',
            type: 'selector',
            required: true
          },
          {
            id: 'expectedText',
            name: 'Expected Text',
            type: 'string',
            required: true
          }
        ],
        code: {
          java: 'assertThat(page.locator("{{selector}}")).hasText("{{expectedText}}");',
          typescript: 'await expect(page.locator("{{selector}}")).toHaveText("{{expectedText}}");',
          cucumber: 'Then I should see "{{expectedText}}" in "{{selector}}"'
        }
      },
      {
        id: 'playwright-wait',
        name: 'Wait for Selector',
        description: 'Wait for element to be visible',
        category: 'Wait',
        parameters: [
          {
            id: 'selector',
            name: 'Selector',
            type: 'selector',
            required: true
          }
        ],
        code: {
          java: 'page.waitForSelector("{{selector}}");',
          typescript: 'await page.waitForSelector("{{selector}}");',
          cucumber: 'Then I wait for "{{selector}}" to be visible'
        }
      }
    ]
  },
  {
    id: 'cypress-web',
    name: 'Web Actions',
    frameworkId: 'cypress',
    isStandard: true,
    steps: [
      {
        id: 'cypress-visit',
        name: 'Visit URL',
        description: 'Visit a specific URL',
        category: 'Navigation',
        parameters: [
          {
            id: 'url',
            name: 'URL',
            type: 'string',
            required: true
          }
        ],
        code: {
          typescript: 'cy.visit("{{url}}");',
          cucumber: 'When I visit "{{url}}"'
        }
      },
      {
        id: 'cypress-click',
        name: 'Click Element',
        description: 'Click on an element',
        category: 'Interaction',
        parameters: [
          {
            id: 'selector',
            name: 'Selector',
            type: 'selector',
            required: true
          }
        ],
        code: {
          typescript: 'cy.get("{{selector}}").click();',
          cucumber: 'When I click on "{{selector}}"'
        }
      },
      {
        id: 'cypress-type',
        name: 'Type Text',
        description: 'Type text into an input field',
        category: 'Interaction',
        parameters: [
          {
            id: 'selector',
            name: 'Selector',
            type: 'selector',
            required: true
          },
          {
            id: 'text',
            name: 'Text',
            type: 'string',
            required: true
          }
        ],
        code: {
          typescript: 'cy.get("{{selector}}").type("{{text}}");',
          cucumber: 'When I type "{{text}}" into "{{selector}}"'
        }
      },
      {
        id: 'cypress-assert-text',
        name: 'Assert Text',
        description: 'Verify element contains text',
        category: 'Assertion',
        parameters: [
          {
            id: 'selector',
            name: 'Selector',
            type: 'selector',
            required: true
          },
          {
            id: 'expectedText',
            name: 'Expected Text',
            type: 'string',
            required: true
          }
        ],
        code: {
          typescript: 'cy.get("{{selector}}").should("contain", "{{expectedText}}");',
          cucumber: 'Then I should see "{{expectedText}}" in "{{selector}}"'
        }
      }
    ]
  }
];

