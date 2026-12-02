// Egypt salary rules. Reviewed 2 Dec 2026. Update each January.
const TAX={insEmp:0.11,insMin:2700,insMax:16700,personal:20000};
// columns by annual taxable base (law 7/2024 art. 8): [upper limit of column, bands [upTo, rate]]
function incomeTax(base){
 base=Math.floor(base/10)*10;
 const full=[[40000,0],[55000,.10],[70000,.15],[200000,.20],[400000,.225],[1200000,.25],[Infinity,.275]];
 let drop=0;
 if(base>1200000)drop=6; else if(base>900000)drop=5; else if(base>800000)drop=4; else if(base>700000)drop=3; else if(base>600000)drop=2; else drop=0;
 // dropped bands: first band becomes the next column's first band starting at 0
 let bands;
 if(base>1200000)bands=[[1200000,.25],[Infinity,.275]];
 else if(base>900000)bands=[[400000,.225],[1200000,.25]];
 else if(base>800000)bands=[[200000,.20],[400000,.225],[1200000,.25]];
 else if(base>700000)bands=[[70000,.15],[200000,.20],[400000,.225],[1200000,.25]];
 else if(base>600000)bands=[[55000,.10],[70000,.15],[200000,.20],[400000,.225],[1200000,.25]];
 else bands=full;
 let t=0,prev=0;
 for(const [lim,r] of bands){ if(base>prev){t+=(Math.min(base,lim)-prev)*r;} prev=lim; if(base<=lim)break;}
 return t;
}
if(typeof module!=='undefined')module.exports={incomeTax,TAX};
