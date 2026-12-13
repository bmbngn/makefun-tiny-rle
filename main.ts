f=require('fs');[p]=f.globSync('/input/*')
f.writeFileSync(p.replace(/in/g,'out'),(''+f.readFileSync(p)).replace(/.*\n/,'').replace(/(.)\1*/g,(m,c)=>m.length+c))