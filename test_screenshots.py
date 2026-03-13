import time
from playwright.sync_api import sync_playwright

def run():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()
        page.set_viewport_size({"width": 1280, "height": 720})

        # Go to features page and click a subfeature to open the modal
        page.goto("http://localhost:5173/#/features")
        page.wait_for_selector(".feature-card", state="visible")

        # Click the first "VIEW X SUBFEATURES" button
        try:
            page.locator("button:has-text('VIEW')").first.click()
            time.sleep(1) # wait for modal animation
            page.screenshot(path="features_modal.png")
            print("Successfully took screenshot of features modal.")
        except Exception as e:
            print(f"Failed to take features modal screenshot: {e}")

        browser.close()

if __name__ == "__main__":
    run()
