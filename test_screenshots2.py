import time
from playwright.sync_api import sync_playwright

def run():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()
        page.set_viewport_size({"width": 1280, "height": 720})

        # Test Script Page changes (Game Stats and Script tags hover)
        page.goto("http://localhost:5173/#/script")
        page.wait_for_load_state("networkidle")
        time.sleep(1) # Ensure animations settle
        page.screenshot(path="script_stats_tags.png")
        print("Successfully took screenshot of Script tab.")

        # Test News Widget (Latest Intel open by default)
        page.goto("http://localhost:5173/#/")
        page.wait_for_load_state("networkidle")
        time.sleep(1)
        page.screenshot(path="home_news_widget.png")
        print("Successfully took screenshot of Home tab.")

        # Try hovering premium banner on Sidebar
        try:
            banner = page.locator("text=Premium Access").locator("..").locator("..")
            banner.hover()
            time.sleep(1) # wait for hover animation
            page.screenshot(path="sidebar_premium_hover.png")
            print("Successfully took screenshot of Sidebar Premium hover.")
        except Exception as e:
            print(f"Could not hover premium banner: {e}")

        # Try hovering code block to show copy button
        page.goto("http://localhost:5173/#/script")
        page.wait_for_load_state("networkidle")
        try:
            page.get_by_text("GET SCRIPT").first.click()
            time.sleep(1)
            # Hover over the code block container
            code_block = page.locator("text=loadstring").locator("..").locator("..")
            code_block.hover()
            time.sleep(1)
            page.screenshot(path="script_modal_copy_hover.png")
            print("Successfully took screenshot of Script Modal with Copy hover.")
        except Exception as e:
            print(f"Could not hover copy script: {e}")

        browser.close()

if __name__ == "__main__":
    run()
