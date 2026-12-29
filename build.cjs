const fs=require('node:fs')
const read=file=>fs.readFileSync(file,'utf8')
function inline(file){
 return read(file).replace('<link rel="stylesheet" href="style.css">',()=>'<style>'+read('style.css')+'</style>')
 .replace(/url\((assets\/[^)]+\.woff2)\)/g,(_,name)=>'url(data:font/woff2;base64,'+fs.readFileSync(name).toString('base64')+')')
 .replace(/<script src="([^"]+)"><\/script>/g,(_,name)=>'<script>'+read(name).replace(/<\/script/gi,'<\\/script')+'</script>')
}
const fallback=Buffer.from(inline('classic.html')).toString('base64')
const html=inline('index.html').replace('location.replace("classic.html")',()=> 'location.replace(URL.createObjectURL(new Blob([Uint8Array.from(atob("'+fallback+'"),c=>c.charCodeAt(0))],{type:"text/html;charset=utf-8"})))')
fs.writeFileSync('Germany-by-Rail.html',html)
