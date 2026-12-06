"""Regression checks for public text selection and image copying.
Run with: python3 tests/content_copy.py
"""
import asyncio
from playwright.async_api import async_playwright


async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        for viewport in [{"width": 1111, "height": 570}, {"width": 390, "height": 844}]:
            page = await browser.new_page(viewport=viewport)
            await page.goto("http://localhost:8080/work/memoire-du-golfe")
            heading = page.locator("h1").first
            await heading.wait_for()
            assert await heading.evaluate("el => getComputedStyle(el).userSelect") != "none", "Text must be selectable"
            selected = await heading.evaluate("""el => {
                const range = document.createRange();
                range.selectNodeContents(el);
                const selection = window.getSelection();
                selection.removeAllRanges();
                selection.addRange(range);
                return selection.toString();
            }""")
            assert selected.strip(), "Selecting the artwork title must yield text"
            assert await heading.evaluate("el => el.dispatchEvent(new KeyboardEvent('keydown', {key:'c', ctrlKey:true, bubbles:true, cancelable:true}))"), "Copy shortcut must not be blocked"
            image = page.locator("main img").first
            await image.wait_for()
            assert await image.evaluate("el => getComputedStyle(el).pointerEvents") != "none", "Images must receive right-click and touch events"
            assert await image.evaluate("el => el.dispatchEvent(new MouseEvent('contextmenu', {bubbles:true, cancelable:true}))"), "Image context menu must not be blocked"
            assert await image.evaluate("el => el.dispatchEvent(new DragEvent('dragstart', {bubbles:true, cancelable:true}))"), "Image dragging must not be blocked"
            print(f"PASS: text selection, copy shortcut and image copying at {viewport['width']}px")
            await page.close()
        await browser.close()


asyncio.run(main())
