// The film wears the same art and skins as the game: this loads both and hands their functions to film.js.
const fs=require('fs'),path=require('path'),vm=require('vm');const {createCanvas,GlobalFonts}=require('@napi-rs/canvas');
const font=['/usr/share/texmf/fonts/opentype/public/tex-gyre/texgyreheros-bold.otf','/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf'].find(f=>fs.existsSync(f));if(font)GlobalFonts.registerFromPath(font,'HelvB');
const root=path.join(__dirname,'../..'),names=['W','H','TAU','K','CAND','rnd','cl','lerp','ss','eo','ei','back','hold','poly','blob','circ','S','at','L','drip','gum','mint','cane','lentil','mallow','chunk','puff','trail','burst','sky','cloud','peak','hills','tree','lolly','sparkle','flakes','cannon','machine','ginger','mug','steam','tower','wall','crenels','flag','fort','walrus'];
const box={console,Math,Date};vm.createContext(box);
vm.runInContext(fs.readFileSync(root+'/art.js','utf8')+'\n'+fs.readFileSync(root+'/skins.js','utf8')+`\n{const q=SKINS.find(v=>v.id===${JSON.stringify(process.env.SKIN||'winter')});if(!q)throw new Error('no such skin');putOn(q);globalThis.OUT={${names.join(',')},SK}}`,box);
module.exports={createCanvas,...box.OUT};
