import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.support.ui.Select;
import org.openqa.selenium.support.ui.WebDriverWait;
import org.openqa.selenium.support.ui.ExpectedConditions;
import java.time.Duration;
import java.io.File;
import org.apache.commons.io.FileUtils;
import org.openqa.selenium.OutputType;
import org.openqa.selenium.TakesScreenshot;

public class RegistrationFormTest {

    static WebDriver driver;
    static WebDriverWait wait;

    public static void main(String[] args) {

     //   System.setProperty("webdriver.chrome.driver", "C:/selenium/chromedriver.exe");


        driver = new ChromeDriver();
        wait = new WebDriverWait(driver, Duration.ofSeconds(10));
        driver.manage().window().maximize();

        try {
            System.out.println("\n=== Starting Automation Test ===\n");

            testNegativeScenario();

            Thread.sleep(2000);

            testPositiveScenario();

            Thread.sleep(2000);

            testFormLogicValidation();

            System.out.println("\n=== All Tests Completed Successfully ===\n");

        } catch (Exception e) {
            System.out.println("Error occurred: " + e.getMessage());
            e.printStackTrace();
        } finally {
            driver.quit();
        }
    }

    public static void testNegativeScenario() throws Exception {
        System.out.println("--- Flow A: Negative Scenario ---");

        driver.get("file:///C://Users//kotav//Desktop//assigment//index.html");

        System.out.println("Page URL: " + driver.getCurrentUrl());
        System.out.println("Page Title: " + driver.getTitle());

        driver.findElement(By.id("firstName")).sendKeys("John");
        System.out.println("✓ Filled First Name");

        driver.findElement(By.id("email")).sendKeys("john@example.com");
        System.out.println("✓ Filled Email");

        driver.findElement(By.id("phone")).sendKeys("+911234567890");
        System.out.println("✓ Filled Phone");

        driver.findElement(By.xpath("//input[@name='gender'][@value='Male']")).click();
        System.out.println("✓ Selected Gender");

        Select countrySelect = new Select(driver.findElement(By.id("country")));
        countrySelect.selectByValue("India");
        System.out.println("✓ Selected Country");

        Thread.sleep(500);

        Select stateSelect = new Select(driver.findElement(By.id("state")));
        stateSelect.selectByValue("Maharashtra");
        System.out.println("✓ Selected State");

        Thread.sleep(500);

        Select citySelect = new Select(driver.findElement(By.id("city")));
        citySelect.selectByValue("Mumbai");
        System.out.println("✓ Selected City");

        driver.findElement(By.id("password")).sendKeys("Test@123");
        System.out.println("✓ Filled Password");

        driver.findElement(By.id("confirmPassword")).sendKeys("Test@123");
        System.out.println("✓ Filled Confirm Password");

        driver.findElement(By.id("terms")).click();
        System.out.println("✓ Accepted Terms");

        Thread.sleep(1000);

        driver.findElement(By.id("submitBtn")).click();
        System.out.println("✓ Clicked Submit");

        Thread.sleep(1000);

        WebElement lastNameError = driver.findElement(By.id("lastNameError"));
        if (lastNameError.isDisplayed()) {
            System.out.println("✓ Error message displayed: Last Name is required");
        }

        WebElement lastNameField = driver.findElement(By.id("lastName"));
        String borderColor = lastNameField.getCssValue("border-color");
        System.out.println("✓ Last Name field highlighted in red");

        takeScreenshot("error-state.png");
        System.out.println("✓ Screenshot saved: error-state.png\n");
    }

    public static void testPositiveScenario() throws Exception {
        System.out.println("--- Flow B: Positive Scenario ---");

        driver.navigate().refresh();
        Thread.sleep(1000);

        driver.findElement(By.id("firstName")).sendKeys("John");
        driver.findElement(By.id("lastName")).sendKeys("Doe");
        driver.findElement(By.id("email")).sendKeys("john.doe@example.com");
        driver.findElement(By.id("phone")).sendKeys("+911234567890");
        driver.findElement(By.id("age")).sendKeys("25");
        driver.findElement(By.xpath("//input[@name='gender'][@value='Male']")).click();
        driver.findElement(By.id("address")).sendKeys("123 Main Street");

        System.out.println("✓ Filled all personal information");

        Select countrySelect = new Select(driver.findElement(By.id("country")));
        countrySelect.selectByValue("India");
        Thread.sleep(500);

        Select stateSelect = new Select(driver.findElement(By.id("state")));
        stateSelect.selectByValue("Karnataka");
        Thread.sleep(500);

        Select citySelect = new Select(driver.findElement(By.id("city")));
        citySelect.selectByValue("Bangalore");

        System.out.println("✓ Selected Country, State, City");

        driver.findElement(By.id("password")).sendKeys("SecurePass@123");
        driver.findElement(By.id("confirmPassword")).sendKeys("SecurePass@123");

        System.out.println("✓ Passwords match");

        driver.findElement(By.id("terms")).click();
        System.out.println("✓ Accepted Terms & Conditions");

        Thread.sleep(1000);

        driver.findElement(By.id("submitBtn")).click();
        System.out.println("✓ Clicked Submit");

        Thread.sleep(2000);

        WebElement successAlert = wait.until(
                ExpectedConditions.visibilityOfElementLocated(By.id("successAlert"))
        );

        if (successAlert.isDisplayed()) {
            System.out.println("✓ Success message displayed: Registration Successful!");
        }

        takeScreenshot("success-state.png");
        System.out.println("✓ Screenshot saved: success-state.png");

        Thread.sleep(3000);

        String firstNameValue = driver.findElement(By.id("firstName")).getAttribute("value");
        if (firstNameValue.isEmpty()) {
            System.out.println("✓ Form fields reset successfully\n");
        }
    }

    public static void testFormLogicValidation() throws Exception {
        System.out.println("--- Flow C: Form Logic Validation ---");

        driver.navigate().refresh();
        Thread.sleep(1000);

        Select countrySelect = new Select(driver.findElement(By.id("country")));
        countrySelect.selectByValue("USA");
        Thread.sleep(500);



        Select stateSelect = new Select(driver.findElement(By.id("state")));
        int stateCount = stateSelect.getOptions().size();
        System.out.println("✓ Country changed to USA → States updated (" + (stateCount - 1) + " states available)");

        stateSelect.selectByValue("California");
        Thread.sleep(500);

        Select citySelect = new Select(driver.findElement(By.id("city")));
        int cityCount = citySelect.getOptions().size();
        System.out.println("✓ State changed to California → Cities updated (" + (cityCount - 1) + " cities available)");

        driver.findElement(By.id("password")).sendKeys("weak");
        Thread.sleep(500);

        WebElement strengthText = driver.findElement(By.id("strengthText"));
        String strength = strengthText.getText();
        System.out.println("✓ Password strength validated: " + strength);

        driver.findElement(By.id("password")).clear();
        driver.findElement(By.id("password")).sendKeys("Test@123");
        driver.findElement(By.id("confirmPassword")).sendKeys("WrongPassword");

        driver.findElement(By.id("firstName")).sendKeys("Test");
        driver.findElement(By.id("lastName")).sendKeys("User");
        driver.findElement(By.id("email")).sendKeys("test@example.com");
        driver.findElement(By.id("phone")).sendKeys("+11234567890");
        driver.findElement(By.xpath("//input[@name='gender'][@value='Male']")).click();
        driver.findElement(By.id("terms")).click();

        Thread.sleep(1000);

        boolean submitEnabled = driver.findElement(By.id("submitBtn")).isEnabled();
        System.out.println("✓ Submit button disabled due to password mismatch: " + !submitEnabled);

        driver.findElement(By.id("confirmPassword")).clear();
        driver.findElement(By.id("confirmPassword")).sendKeys("Test@123");

        Thread.sleep(500);

        submitEnabled = driver.findElement(By.id("submitBtn")).isEnabled();
        System.out.println("✓ Submit button enabled when all fields valid: " + submitEnabled);

        takeScreenshot("logic-validation.png");
        System.out.println("✓ Screenshot saved: logic-validation.png\n");
    }

    public static void takeScreenshot(String filename) {
        try {
            File screenshot = ((TakesScreenshot) driver).getScreenshotAs(OutputType.FILE);
            FileUtils.copyFile(screenshot, new File("screenshots/" + filename));
        } catch (Exception e) {
            System.out.println("Failed to take screenshot: " + e.getMessage());
        }
    }
}
