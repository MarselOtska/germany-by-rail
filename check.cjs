const {chromium}=require('playwright')
const assert=require('node:assert')
;(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
 try{
 const page=await browser.newPage()
 const errors=[]
 page.on('pageerror',e=>{console.error(e.message);errors.push(e.message)})
 page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
 await page.goto(process.env.SITE||'file://'+process.cwd()+'/index.html')
 for(const [width,height] of [[1280,800],[390,844]]){
 await page.setViewportSize({width,height})
 await page.waitForTimeout(500)
 if(await page.locator('#skip').isVisible())await page.click('#skip')
 await page.waitForTimeout(180)
 for(let i of [0,1,2,3,4,5,6]){
 await page.evaluate(i=>scrollTo(0,(document.documentElement.scrollHeight-innerHeight)*i/6),i)
 await page.waitForTimeout(250)
 await page.screenshot({path:'/tmp/zug'+width+'-'+i+'.png'})
 console.log(width,i,await page.locator('h1').innerText())
 }
 const download=page.waitForEvent('download',{timeout:5000});await page.click('#card');await (await download).saveAs('/tmp/postcard.png')
 await page.click('#audio');await page.click('#audio');await page.click('#menu')
 await page.getByText('03　Cologne').click();await page.waitForTimeout(1200)
 assert.match(await page.locator('h1').innerText(),/COLOGNE/)
 await page.click('#ticket');await page.click('#board');await page.waitForTimeout(1200)
 assert.match(await page.locator('h1').innerText(),/BERLIN/)
 await page.keyboard.press('Home');await page.waitForTimeout(600)
 }
 await page.click('#menu')
 await page.click('#replay')
 await page.waitForSelector('#skip',{state:'visible',timeout:4000})
 await page.keyboard.press('Escape')
 assert.equal(await page.locator('#skip').isVisible(),false)
 await page.emulateMedia({reducedMotion:'reduce'})
 await page.reload()
 assert.equal(await page.locator('#skip').isVisible(),false)
 await page.click('#next')
 await page.waitForFunction(()=>document.querySelector('h1').innerText.includes('BERLIN'))
 assert.deepEqual(errors,[])
 }finally{await browser.close()}
})()
