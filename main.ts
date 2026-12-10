f=require('fs'),n=f.readdirSync('/input')+'',f.writeFileSync('/output/'+n.replace(/in$/,'out'),(''+f.readFileSync('/input/'+n)).replace(/.*\n/,'').replace(/(.)\1*/g,(m,c)=>m.length+c))
// design: strip the T header line
// first, so only strings remain.
// One whole-text regex then scans
// every maximal run: (.)\1* .
// Dot never matches a newline, so
// runs cannot cross line borders
// and newlines pass through as-is.
// Each match emits m.length then
// its character: count+char, with
// multi-digit counts for long runs.
// Single linear pass, O(n) time,
// no per-line split/join needed.
// with() is banned by Node type
// stripping, so plain fs sync I/O
// maps the one in file to out.
