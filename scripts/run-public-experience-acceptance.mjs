import { mkdir, writeFile } from 'node:fs/promises';
import { spawn } from 'node:child_process';
import path from 'node:path';

const commands=[
 {name:'lint',args:['run','lint']},
 {name:'typecheck',args:['run','typecheck']},
 {name:'build',args:['run','build']},
];
const outputDir=path.join(process.cwd(),'artifacts','public-experience-acceptance');
await mkdir(outputDir,{recursive:true});
const results=[];
for(const command of commands){
 const startedAt=new Date().toISOString(),started=Date.now();
 let stdout='',stderr='';
 const child=spawn('npm',command.args,{cwd:process.cwd(),env:{...process.env,CI:'true'},stdio:['ignore','pipe','pipe']});
 child.stdout.setEncoding('utf8');child.stderr.setEncoding('utf8');
 child.stdout.on('data',chunk=>{stdout+=chunk;process.stdout.write(chunk)});
 child.stderr.on('data',chunk=>{stderr+=chunk;process.stderr.write(chunk)});
 const exitCode=await new Promise(resolve=>{child.on('error',error=>{stderr+=String(error);resolve(127)});child.on('close',code=>resolve(code??1))});
 const durationMs=Date.now()-started;
 const log=stdout+'\n--- STDERR ---\n'+stderr;
 const logPath=path.join(outputDir,command.name+'.log');
 await writeFile(logPath,log);
 results.push({name:command.name,command:'npm '+command.args.join(' '),startedAt,durationMs,exitCode,status:exitCode===0?'passed':'failed',logPath:path.relative(process.cwd(),logPath).split(path.sep).join('/')});
}
const report={generatedAt:new Date().toISOString(),commit:process.env.GITHUB_SHA||null,branch:process.env.GITHUB_REF_NAME||null,commands:results,passed:results.filter(x=>x.exitCode===0).length,failed:results.filter(x=>x.exitCode!==0).length};
await writeFile(path.join(outputDir,'summary.json'),JSON.stringify(report,null,2)+'\n');
const markdown=[
 '# Public Experience consolidated acceptance',
 '',
 '- Generated: '+report.generatedAt,
 '- Commit: '+(report.commit||'local'),
 '- Branch: '+(report.branch||'local'),
 '- Passed: '+report.passed,
 '- Failed: '+report.failed,
 '',
 '| Command | Status | Duration (ms) | Exit code | Log |',
 '|---|---|---:|---:|---|',
 ...results.map(x=>'| '+x.command+' | '+x.status+' | '+x.durationMs+' | '+x.exitCode+' | '+path.basename(x.logPath)+' |'),
 '',
 'The build command includes the repository test chain and Next.js production build. See individual logs for full output.',
].join('\n')+'\n';
await writeFile(path.join(outputDir,'summary.md'),markdown);
console.log(markdown);
if(report.failed)process.exitCode=1;
