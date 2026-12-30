// Run with: node --test tests/meta-pixel.test.cjs
// No live requests or browser dependencies. Uses TypeScript already installed
// by the project, a deterministic hook harness, fake storage and fake Image.
// Browser/Events Manager validation is still required before production activation.
const {test}=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const vm=require("node:vm");
const ts=require("typescript");
const project=path.resolve(__dirname,"..");

function loadTs(relative, deps={}, cache=new Map()){
  const filename=path.resolve(project,relative);
  if(cache.has(filename))return cache.get(filename).exports;
  const mod={exports:{}};cache.set(filename,mod);
  const code=ts.transpileModule(fs.readFileSync(filename,"utf8"),{
    compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,jsx:ts.JsxEmit.ReactJSX},
    fileName:filename,
  }).outputText;
  const resolve=(name)=>{
    if(Object.hasOwn(deps,name))return deps[name];
    if(name.startsWith(".")||name.startsWith("@/")){
      const base=name.startsWith("@/")?path.join(project,name.slice(2)):path.resolve(path.dirname(filename),name);
      const candidate=[base,base+".ts",base+".tsx",path.join(base,"index.ts")].find(v=>fs.existsSync(v)&&fs.statSync(v).isFile());
      if(candidate)return loadTs(path.relative(project,candidate),deps,cache);
    }
    return require(name);
  };
  vm.runInThisContext("(function(require,module,exports){"+code+"\n})",{filename})(resolve,mod,mod.exports);
  return mod.exports;
}

const core=loadTs("content/meta-pixel.ts");
const origin=core.META_PIXEL_ORIGIN;
const key=core.META_ADS_CONSENT_KEY;
test("approved public URLs only, including noindex coauthor and public consultation",()=>{
  for(const p of ["/","/book-writing/coauthor","/apply","/consultation","/news/resources","/reviews/book-writing","/privacy","/bookclub/classics"])
    assert.equal(core.metaPublicPath(p),p);
  for(const p of ["/admin","/admin/reviews","/api/board-files/x","/does-not-exist","/book-writing/coauthor?email=x","/apply#private","https://example.invalid","/news/resources/a/b"])
    assert.equal(core.metaPublicPath(p),null,p);
  assert.equal(core.metaPublicPath("/news/notices/notice-123"),"/news/notices");
});
test("PageView payload contains only pixel ID, event, safe address, timestamp and image mode",()=>{
  const u=new URL(core.metaPageViewUrl("/news/resources/student-name-123",123));
  assert.equal(u.origin,"https://www.facebook.com");
  assert.equal(u.pathname,"/tr");
  assert.deepEqual(Object.fromEntries(u.searchParams),{
    id:"2060226957979335",ev:"PageView",dl:origin+"/news/resources",noscript:"1",ts:"123"
  });
  assert.equal(core.metaPageViewUrl("/admin",123),null);
  assert.equal(core.metaPageViewUrl("/apply?name=DENY",123),null);
});

// Deterministically exercise the actual consent component with fake hooks and
// transport. This is a unit test, not a replacement for browser hydration tests.
function harness({initialPath="/", initialOrigin=origin, stored=null, storageBlocked=false}={}){
  const hooks=[],effects=[],listeners=new Map(),requests=[];
  let index=0,dirty=true,pathname=initialPath,visible=true,output;
  const location={origin:initialOrigin,pathname,search:"",hash:""};
  const store=new Map(stored?[[key,stored]]:[]);
  const prevWindow=global.window,prevStorage=global.localStorage;
  Object.defineProperty(global,"localStorage",{configurable:true,value:{
    getItem:k=>{if(storageBlocked)throw Error("blocked");return store.get(k)??null;},
    setItem:(k,v)=>{if(storageBlocked)throw Error("blocked");store.set(k,v);},
  }});
  global.window={location,Image:class{set src(value){requests.push({value,referrerPolicy:this.referrerPolicy})}},
    addEventListener:(name,fn)=>listeners.set(name,fn),
    removeEventListener:(name)=>listeners.delete(name)};
  const same=(a,b)=>a&&b&&a.length===b.length&&a.every((v,i)=>Object.is(v,b[i]));
  const react={
    createContext:(v)=>({Provider:Symbol("provider"),value:v}),
    useContext:c=>c.value,
    useState:initial=>{
      const i=index++;if(!hooks[i]){
        hooks[i]={value:initial,set(next){const value=typeof next==="function"?next(hooks[i].value):next;if(!Object.is(hooks[i].value,value)){hooks[i].value=value;dirty=true;}}};
      }
      return [hooks[i].value,hooks[i].set];
    },
    useRef:value=>{const i=index++;return (hooks[i]??={current:value});},
    useEffect:(fn,deps)=>{const i=index++;if(!hooks[i]||!same(hooks[i].deps,deps)){const old=hooks[i]?.cleanup;hooks[i]={deps};effects.push(()=>{old?.();hooks[i].cleanup=fn();});}},
  };
  const mod=loadTs("components/meta-pixel.tsx",{"react":react,"next/navigation":{usePathname:()=>pathname}, "@/content/meta-pixel":core});
  let markedPath;
  function flush(){
    let guard=0;
    while(dirty){
      assert(++guard<30,"render did not settle");dirty=false;index=0;
      output=mod.MetaPixel({children:null});
      // Mark only a public Header actually rendered on this route. Child passive
      // effect runs before parent effects; the real Header calls this same setter.
      if(visible&&markedPath!==pathname){markedPath=pathname;output.props.value(pathname);}
      while(effects.length)effects.shift()();
    }
  }
  function findButton(label,node=output){
    if(!node)return null;
    if(Array.isArray(node))return node.map(n=>findButton(label,n)).find(Boolean)||null;
    if(typeof node!=="object")return null;
    if(node.type==="button"&&node.props.children===label)return node;
    return findButton(label,node.props?.children??null);
  }
  function checkConsent(){
    function collect(node){
      if(!node||typeof node!=="object")return [];
      if(Array.isArray(node))return node.flatMap(collect);
      return node.type==="input"&&node.props.type==="checkbox"?[node]:collect(node.props?.children);
    }
    const fields=collect(output);assert.equal(fields.length,2);
    fields.forEach(field=>field.props.onChange({target:{checked:true}}));flush();
  }
  function click(label){const btn=findButton(label);assert(btn,`missing button ${label}`);btn.props.onClick();flush();}
  function go(path,header=true){pathname=path;location.pathname=path;visible=header;if(!header)markedPath=undefined;dirty=true;flush();}
  function cleanup(){global.window=prevWindow;Object.defineProperty(global,"localStorage",{configurable:true,value:prevStorage});}
  function externalDeny(){store.set(key,JSON.stringify({choice:"denied",expiresAt:Date.now()+1e8}));listeners.get("storage")?.({key});flush();}
  flush();
  return {requests,click,checkConsent,go,findButton,cleanup,externalDeny,location};
}

test("default deny, explicit consent, SPA dedup, return visit, withdrawal and clean payload",()=>{
  const h=harness();
  try{
    assert.equal(h.requests.length,0);
    h.click("거부");assert.equal(h.requests.length,0);
    h.click("광고 추적 설정");h.click("동의");assert.equal(h.requests.length,0);h.checkConsent();h.click("동의");assert.equal(h.requests.length,1);
    h.go("/book-writing/free-class");assert.equal(h.requests.length,2);
    h.location.search="?email=private@example.invalid";h.location.hash="#private";
    h.go("/book-writing/free-class");assert.equal(h.requests.length,2);
    h.click("광고 추적 설정");h.click("거부");assert.equal(h.requests.length,2);
    h.click("광고 추적 설정");h.checkConsent();h.click("동의");assert.equal(h.requests.length,2);
    h.go("/consultation");assert.equal(h.requests.length,3);
    h.go("/admin",false);assert.equal(h.requests.length,3);assert(!h.findButton("광고 추적 설정"));
    h.go("/news/resources/missing",false);assert.equal(h.requests.length,3);
    h.go("/book-writing/free-class");assert.equal(h.requests.length,4);
    h.go("/news/resources/student-identifier-123");assert.equal(h.requests.length,5);
    h.externalDeny();h.go("/");assert.equal(h.requests.length,5);
    for(const r of h.requests){
      assert.equal(r.referrerPolicy,"no-referrer");
      assert(!r.value.includes("private")&&!r.value.includes("student-identifier"));
      assert.equal(new URL(r.value).searchParams.get("ev"),"PageView");
    }
  }finally{h.cleanup();}
});
test("expired consent and preview/other origins never send",()=>{
  const expired=harness({stored:JSON.stringify({choice:"granted",expiresAt:1})});
  try{assert.equal(expired.requests.length,0);assert(expired.findButton("동의"));}finally{expired.cleanup();}
  const preview=harness({initialOrigin:"https://preview.vercel.app",stored:JSON.stringify({choice:"granted",expiresAt:Date.now()+1e8})});
  try{assert.equal(preview.requests.length,0);assert(!preview.findButton("동의"));}finally{preview.cleanup();}
});
test("storage blocked: no implicit consent; explicit permission only for the current tab",()=>{
  const h=harness({storageBlocked:true});
  try{
    assert.equal(h.requests.length,0);
    h.checkConsent();h.click("동의");assert.equal(h.requests.length,1);
    h.go("/apply");assert.equal(h.requests.length,2);
    h.click("광고 추적 설정");h.click("거부");h.go("/");assert.equal(h.requests.length,2);
  }finally{h.cleanup();}
});
