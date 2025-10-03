from playwright.sync_api import sync_playwright, TimeoutError

def run(playwright):
    browser = playwright.chromium.launch(headless=True)
    context = browser.new_context()
    page = context.new_page()

    # Listen for all console events and print them
    page.on("console", lambda msg: print(f"CONSOLE: {msg.text}"))

    try:
        page.goto("http://localhost:5173/")
        # Wait for the header to be visible to ensure the page has loaded
        page.wait_for_selector('.header', timeout=15000)
        page.screenshot(path="jules-scratch/verification/verification.png")
        print("Screenshot taken successfully.")
    except TimeoutError:
        print("Timeout waiting for selector. Page content:")
        print(page.content())
    finally:
        browser.close()

with sync_playwright() as playwright:
    run(playwright)