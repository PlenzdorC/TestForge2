import { TestStep, OutputLanguage, Step } from '../types';

export function generateCode(
  testSteps: TestStep[],
  language: OutputLanguage,
  allSteps: Step[],
  frameworkId: string
): string {
  if (testSteps.length === 0) {
    return getEmptyTemplate(language, frameworkId);
  }

  const codeLines: string[] = [];

  testSteps.forEach((testStep) => {
    const step = allSteps.find(s => s.id === testStep.stepId);
    if (!step || !step.code[language]) return;

    let code = step.code[language];
    
    // Replace parameters
    Object.keys(testStep.parameters).forEach((paramKey) => {
      const value = testStep.parameters[paramKey];
      const regex = new RegExp(`\\{\\{${paramKey}\\}\\}`, 'g');
      code = code!.replace(regex, String(value));
    });

    codeLines.push(code);
  });

  return wrapInTemplate(codeLines, language, frameworkId);
}

function getEmptyTemplate(language: OutputLanguage, frameworkId: string): string {
  switch (language) {
    case 'java':
      return getJavaTemplate([], frameworkId);
    case 'typescript':
      return getTypeScriptTemplate([], frameworkId);
    case 'cucumber':
      return getCucumberTemplate([]);
    default:
      return '';
  }
}

function wrapInTemplate(codeLines: string[], language: OutputLanguage, frameworkId: string): string {
  switch (language) {
    case 'java':
      return getJavaTemplate(codeLines, frameworkId);
    case 'typescript':
      return getTypeScriptTemplate(codeLines, frameworkId);
    case 'cucumber':
      return getCucumberTemplate(codeLines);
    default:
      return codeLines.join('\n');
  }
}

function getJavaTemplate(codeLines: string[], frameworkId: string): string {
  const indent = '        ';
  const indentedCode = codeLines.map(line => 
    line.split('\n').map(l => indent + l).join('\n')
  ).join('\n');

  if (frameworkId === 'selenium') {
    return `import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.AfterEach;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.By;
import org.openqa.selenium.support.ui.WebDriverWait;
import org.openqa.selenium.support.ui.ExpectedConditions;
import java.time.Duration;
import static org.junit.jupiter.api.Assertions.*;

public class GeneratedTest {
    private WebDriver driver;

    @BeforeEach
    public void setUp() {
        driver = new ChromeDriver();
    }

    @Test
    public void testScenario() {
${indentedCode || indent + '// Add test steps here'}
    }

    @AfterEach
    public void tearDown() {
        if (driver != null) {
            driver.quit();
        }
    }
}`;
  } else if (frameworkId === 'playwright') {
    return `import com.microsoft.playwright.*;
import org.junit.jupiter.api.*;
import static com.microsoft.playwright.assertions.PlaywrightAssertions.assertThat;

public class GeneratedTest {
    private Playwright playwright;
    private Browser browser;
    private Page page;

    @BeforeEach
    public void setUp() {
        playwright = Playwright.create();
        browser = playwright.chromium().launch();
        page = browser.newPage();
    }

    @Test
    public void testScenario() {
${indentedCode || indent + '// Add test steps here'}
    }

    @AfterEach
    public void tearDown() {
        if (browser != null) {
            browser.close();
        }
        if (playwright != null) {
            playwright.close();
        }
    }
}`;
  }

  return indentedCode;
}

function getTypeScriptTemplate(codeLines: string[], frameworkId: string): string {
  const indent = '    ';
  const indentedCode = codeLines.map(line => 
    line.split('\n').map(l => indent + l).join('\n')
  ).join('\n');

  if (frameworkId === 'selenium') {
    return `import { Builder, By, until, WebDriver } from 'selenium-webdriver';
import { expect } from 'chai';

describe('Generated Test', () => {
    let driver: WebDriver;

    before(async () => {
        driver = await new Builder().forBrowser('chrome').build();
    });

    it('should execute test scenario', async () => {
${indentedCode || indent + '// Add test steps here'}
    });

    after(async () => {
        await driver.quit();
    });
});`;
  } else if (frameworkId === 'playwright') {
    return `import { test, expect, Page } from '@playwright/test';

test.describe('Generated Test', () => {
    test('should execute test scenario', async ({ page }) => {
${indentedCode || indent + '// Add test steps here'}
    });
});`;
  } else if (frameworkId === 'cypress') {
    return `describe('Generated Test', () => {
    it('should execute test scenario', () => {
${indentedCode || indent + '// Add test steps here'}
    });
});`;
  }

  return indentedCode;
}

function getCucumberTemplate(codeLines: string[]): string {
  const indent = '    ';
  const indentedCode = codeLines.map(line => indent + line).join('\n');

  return `Feature: Generated Test Scenario
  
  Scenario: Execute test steps
${indentedCode || indent + '# Add test steps here'}`;
}

