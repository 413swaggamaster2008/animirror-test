const themeKey='youknowitsme-theme'
let currentTheme='dark'
try { if(localStorage.getItem(themeKey)==='light')currentTheme='light' } catch {}
function setTheme(theme,persist=true){
 currentTheme=theme==='light'?'light':'dark'
 document.documentElement.setAttribute?.('data-theme',currentTheme)
 if(persist)try{localStorage.setItem(themeKey,currentTheme)}catch{}
 paintTree()
}

const treeGenres={
 action:{hue:25,shape:'spark'},romance:{hue:328,shape:'flower'},fantasy:{hue:153,shape:'leaf'},
 science_fiction:{hue:205,shape:'diamond'},horror:{hue:270,shape:'moon'},
 sports:{hue:48,shape:'ring'},slice_of_life:{hue:112,shape:'leaf'}
}
function treeAppearance(bank){
 const favorites=readFavorites()
 const genres=new Map()
 for(const key of favorites.works){
  for(const tag of UNIVERSE_META.get(key)?.tags||[]) {
   if(treeGenres[tag])genres.set(tag,(genres.get(tag)||0)+1)
  }
 }
 for(const key of favorites.people){
  const person=charactersByKey.get(key)
  for(const tag of UNIVERSE_META.get(titleKey(person.show))?.tags||[]){
   if(treeGenres[tag])genres.set(tag,(genres.get(tag)||0)+0.4)
  }
 }
 if(!genres.size){
  const stories=normalizedName(bank?.['favorite:stories'])
  for(const [key,words] of [
   ['romance',/романтик|любов/],['fantasy',/фэнтези|магия|волшеб/],['action',/экшен|битв|боевик/],
   ['science_fiction',/киберпанк|космос|фантастик/],['horror',/хоррор|ужас|мистик/],
   ['sports',/спорт|баскетбол|волейбол/],['slice_of_life',/повседнев|уют/]
  ])if(words.test(stories))genres.set(key,1)
 }
 const primary=[...genres].sort((a,b)=>b[1]-a[1])[0]?.[0]
 const traits=computeProfileFromBank(bank)
 const warmth=(traits[18].value??2)-2
 const growth=Math.min(1,answeredIds(bank).length/questions.size+Math.min(0.10,genres.size*.035))
 return {growth,hue:primary?treeGenres[primary].hue:157+warmth*22,shape:treeGenres[primary]?.shape||'leaf',warmth}
}
let lastTreeFrame=''
function paintTree(homeView=document.documentElement.getAttribute?.('data-screen')==='home'){
 const canvas=document.getElementById('profileTree')
 if(typeof canvas?.getContext!=='function')return
 const context=canvas.getContext('2d')
 if(!context)return
 const {growth,hue,shape,warmth}=treeAppearance(state.responses)
 const {clientWidth:width,clientHeight:height}=canvas,dpr=Math.min(window.devicePixelRatio||1,2)
 if(!width||!height)return
 const frame=[width,height,dpr,homeView,currentTheme,growth.toFixed(3),hue.toFixed(2),shape].join('|')
 if(frame===lastTreeFrame)return
 lastTreeFrame=frame
 canvas.width=Math.round(width*dpr)
 canvas.height=Math.round(height*dpr)
 context.scale(dpr,dpr)
 const dark=currentTheme==='dark'
 const originX=width*(width<700?.70:homeView?.71:.83),originY=height*.91
 const unit=Math.min(height*1.1,width*(width<700?1.66:.64))
 const light=dark?73:34
 let seed=84623
 const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 const points=[]
 const branch=(x,y,length,angle,depth,weight)=>{
  const turn=(random()-.5)*.34
  const heading=angle+turn,nx=x+Math.cos(heading)*length,ny=y+Math.sin(heading)*length
  context.beginPath()
  context.moveTo(x,y)
  context.quadraticCurveTo(x+Math.cos(angle)*length*.56,y+Math.sin(angle)*length*.58,nx,ny)
  context.lineWidth=Math.max(.45,weight)
  context.strokeStyle='hsla('+hue+', '+(18+depth*4)+'%, '+(dark?53-depth:41+depth)+'%, '+(dark?.52:.43)+')'
  context.stroke()
  if(depth===0){points.push([nx,ny,heading]);return}
  const split=.32+random()*.39
  branch(nx,ny,length*(.63+random()*.12),heading-split,depth-1,weight*.58)
  branch(nx,ny,length*(.65+random()*.13),heading+split,depth-1,weight*.55)
  if(depth>=3)branch(nx,ny,length*.70,heading+turn*.75,depth-1,weight*.59)
 }
 const glow=context.createRadialGradient(originX,originY-unit*.42,0,originX,originY-unit*.42,unit*.68)
 glow.addColorStop(0,'hsla('+hue+',52%,'+(dark?32:75)+'%,'+(dark?.52:.46)+')')
 glow.addColorStop(1,'hsla('+hue+',52%,40%,0)')
 context.fillStyle=glow
 context.fillRect(0,0,width,height)
 context.lineCap='round'
 branch(originX,originY,unit*.26,-Math.PI/2+.11,5,unit*.022)
 branch(originX-unit*.012,originY-unit*.13,unit*.23,-Math.PI*.78,4,unit*.010)
 branch(originX+unit*.025,originY-unit*.19,unit*.20,-Math.PI*.28,4,unit*.008)
 for(const [x,y,angle] of points){
  const density=random(),radius=unit*((.0045+random()*.0097)*(1+growth*.55))
  const tilt=angle+random()*1.8
  if(density<.16+growth*.78){
   context.save()
   context.translate(x,y)
   context.rotate(tilt)
   context.fillStyle='hsla('+(hue+random()*34-17)+', 71%, '+light+'%, '+(.21+growth*.54)+')'
   context.strokeStyle=context.fillStyle
   context.lineWidth=Math.max(.7,radius*.14)
   if(shape==='flower'){
    for(let i=0;i<5;i++){
     context.rotate(Math.PI*2/5)
     context.beginPath()
     context.ellipse(radius*.55,0,radius*.64,radius*.29,0,0,Math.PI*2)
     context.fill()
    }
   }else if(shape==='diamond'||shape==='spark'){
    context.beginPath()
    context.moveTo(-radius,0);context.lineTo(0,-radius*.45);context.lineTo(radius,0);context.lineTo(0,radius*.45)
    context.closePath();context.fill()
   }else if(shape==='moon'||shape==='ring'){
    context.beginPath()
    context.arc(0,0,radius*.62,shape==='moon'?.25:0,shape==='moon'?Math.PI*1.66:Math.PI*2)
    context.stroke()
   }else{
    context.beginPath()
    context.ellipse(0,0,radius,radius*(.40+warmth*.04),0,0,Math.PI*2)
    context.fill()
   }
   context.restore()
  }
 }
}
window.addEventListener?.('resize',()=>paintTree())
