f=require('fs'),n=f.readdirSync('/input')+'',f.writeFileSync('/output/'+n.replace(/in$/,'out'),(''+f.readFileSync('/input/'+n)).replace(/.*\n/,'').replace(/(.)\1*/g,(m,c)=>m.length+c))
// coordinator review: whole-text regex, newline never matches dot, runs stay per line; T line stripped first.
// design notes (reviewer revision):
// strip T line: first line removed
// whole-text regex (.)\1* finds runs
// dot never matches a newline
// so runs never cross lines
// count = m.length, multi-digit ok
// emit count then char per run
// single linear scan, O(n) time
// with() is banned in main.ts
// so plain fs sync calls only
// one input file, in -> out name