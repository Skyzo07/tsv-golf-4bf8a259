import F from'fs'
let[p]=F.globSync('/input/*'),k=r=>k[r]??=r.split('\t')[1]?.replace(/\d+/g,m=>m.padStart(99,0))??'é'
F.writeFileSync('/o'+p.slice(3,-2)+'out',(''+F.readFileSync(p)).split('\n').sort((a,b)=>k(a)<k(b)?-1:k(a)>k(b)).join('\n'))