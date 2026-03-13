const pup = require("puppeteer");

const url = "https://www.mercadolivre.com.br/";
const searchFor = "macbook";

let c = 1;

(async ()=>{
    const browser = await pup.launch({headless: false});
    const page = await browser.newPage();
    console.log("iniciei");

    await page.goto(url);
    console.log("fui para url");

    await page.waitForSelector('#cb1-edit');
    await page.type('#cb1-edit', searchFor);

    await Promise.all([
        page.waitForNavigation(),
        page.click(".nav-search-btn")
    ])

    await page.waitForSelector('.poly-box.poly-component__title');
    const links = await page.$$eval('.poly-box.poly-component__title > a', el => el.map(link => link.href));
    for(const link of links){
        console.log('pagina', c);
        await page.goto(link);
        await page.waitForSelector('.ui-pdp-title');

        const title = await page.$eval('.ui-pdp-title', element => element.innerText);
        const price = await page.$eval('.andes-money-amount__fraction', element => element.innerText);

        const obj = {title, price};
        console.log(obj);

        c++;
    }
    


    await browser.close();
})();