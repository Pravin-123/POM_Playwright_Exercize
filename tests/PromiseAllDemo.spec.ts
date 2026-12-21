import { test, expect } from "@playwright/test";

test("Promise all example", async ({ page }) => {

    await page.goto("https://www.google.com");

    const [title, url, heading] = await Promise.all([

        page.title(),

        page.url(),

        page.locator("//div[@class='naW5gc uZekje']//*[name()='svg']").textContent()

    ]);

    console.log("Title: " + title);

    console.log("URL: " + url);

    console.log("Heading: " + heading);

});