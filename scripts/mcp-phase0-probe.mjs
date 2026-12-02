// Isolated stdio protocol probe. No repository access, shell execution or network.
import readline from 'node:readline';
let revision=0, note='probe-only';
const tools=[
  {name:'get_probe_status',description:'Read isolated synthetic probe data only',inputSchema:{type:'object',properties:{},additionalProperties:false}},
  {name:'update_probe_note',description:'Edit synthetic in-memory data only; never Rosarium content',inputSchema:{type:'object',properties:{expectedRevision:{type:'integer',minimum:0},note:{type:'string',maxLength:128}},required:['expectedRevision','note'],additionalProperties:false}},
];
const result=data=>({content:[{type:'text',text:JSON.stringify(data)}]});
const lines=readline.createInterface({input:process.stdin});
for await(const line of lines){
  let request;
  try{
    request=JSON.parse(line);
    if(request.jsonrpc!=='2.0') throw new Error('Invalid JSON-RPC');
    if(request.id===undefined) continue;
    let response;
    if(request.method==='initialize') {
      const version=request.params?.protocolVersion;
      if(!['2026-07-28','2025-11-25'].includes(version)) throw new Error('Unsupported probe protocol');
      response={protocolVersion:version,capabilities:{tools:{}},serverInfo:{name:'rosarium-isolated-probe',version:'0.0.1'}};
    }else if(request.method==='ping') response={};
    else if(request.method==='tools/list') response={tools};
    else if(request.method==='tools/call'){
      const {name,arguments:args={}}=request.params??{};
      if(name==='get_probe_status'&&Object.keys(args).length===0) response=result({scope:'synthetic-memory-only',revision,note});
      else if(name==='update_probe_note'){
        if(process.env.ROSARIUM_PROBE_EDIT!=='1') throw new Error('Edit capability not granted by launcher');
        if(Object.keys(args).sort().join(',')!=='expectedRevision,note'||!Number.isInteger(args.expectedRevision)||typeof args.note!=='string'||args.note.length>128) throw new Error('Invalid arguments');
        if(args.expectedRevision!==revision) throw new Error('Revision conflict');
        note=args.note;revision++;response=result({revision,note});
      }else throw new Error('Unknown tool or invalid arguments');
    }else throw new Error('Unsupported method');
    process.stdout.write(JSON.stringify({jsonrpc:'2.0',id:request.id,result:response})+'\n');
  }catch(error){process.stdout.write(JSON.stringify({jsonrpc:'2.0',id:request?.id??null,error:{code:-32602,message:error.message}})+'\n');}
}
