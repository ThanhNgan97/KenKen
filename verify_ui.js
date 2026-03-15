import { chromium } from 'playwright';
import path from 'path';

async function verify() {
    const browser = await chromium.launch();
    const page = await browser.newPage();

    try {
        console.log('Navigating to local Vite server...');
        await page.goto('http://localhost:5173', { waitUntil: 'networkidle' });

        // Default size is 4x4
        await page.screenshot({ path: '/tmp/kenken_4x4_initial.png' });
        console.log('Took screenshot of initial 4x4 board');

        // Click Solve
        console.log('Clicking Solve Automatically...');
        await page.click('text="Solve Automatically"');

        // Wait for solving to finish (or at least progress significantly)
        // 4x4 solve takes about 150ms per step, so maybe 2-3 seconds total
        await page.waitForTimeout(3000);

        await page.screenshot({ path: '/tmp/kenken_4x4_solved.png' });
        console.log('Took screenshot of 4x4 solved board');

        // Change to 5x5
        console.log('Changing to 5x5...');
        await page.click('text="5x5"');
        await page.waitForTimeout(500);

        await page.screenshot({ path: '/tmp/kenken_5x5_initial.png' });
        console.log('Took screenshot of initial 5x5 board');

    } catch (err) {
        console.error('Error during verification:', err);
    } finally {
        await browser.close();
    }
}

verify();
