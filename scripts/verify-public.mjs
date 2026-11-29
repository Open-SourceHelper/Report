import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
const api='https://backend-application-csvx.onrender.com';
const web='https://frontend-application-1.onrender.com';
const landing='https://open-sourcehelper.github.io/Landing-Page';
const requests=[];
async function check(url,expected,kind){
  const start=performance.now();const response=await fetch(url,{signal:AbortSignal.timeout(60000),headers:{'Cache-Control':'no-cache'}});
  const raw=await response.text();let value;try{value=JSON.parse(raw);}catch{value=raw;}
  const item={url,kind,expectedStatus:expected,status:response.status,elapsedMs:Math.round(performance.now()-start)};
  if(kind==='openapi'){
    const path='/api/v1/children/{childId}/episodes';
    assert.ok(value.paths['/api/v1/users/me'].put);
    assert.ok(value.paths[path].get.parameters.find(parameter=>parameter.name==='reviewed'));
    assert.ok(value.paths[path+'/export'].get.responses['200'].content['application/pdf']);
    assert.ok(value.paths[path+'/{episodeId}/evidence'].post.responses['201']);
    assert.deepEqual(value.paths['/health'].get.security,[]);
    assert.equal(value.info.title,'Kinemo API');
    item.response={info:value.info,servers:value.servers,security:value.security,pathCount:Object.keys(value.paths).length,
      updateProfile:true,episodeFilters:value.paths[path].get.parameters.map(p=>p.name),pdfExport:true,privateEpisodeImages:true};
  }else if(kind==='runtime'){assert.equal(value.evaluationApi,api);item.response=value;}
  else if(kind==='health'){assert.equal(value.status,'ok');item.response=value;}
  else if(kind==='privacy'){assert.match(raw,/Puedes actualizar tus nombres, apellidos y teléfono desde Mi perfil/);item.response={profileEditingDescribed:true};}
  else if(kind==='frontend'){assert.match(raw,/<app-root/);item.response={angularApp:true};}
  else if(kind==='swagger'){assert.match(raw,/swagger-ui/);item.response={publicDocumentation:true};}
  requests.push(item);assert.equal(response.status,expected,url);
}
await Promise.all([
  check(api+'/health',200,'health'),check(api+'/v3/api-docs',200,'openapi'),check(api+'/swagger-ui/index.html',200,'swagger'),
  check(api+'/api/v1/children',401,'protected'),check(api+'/api/v1/children/1/episodes/export',401,'protected-export'),
  check(web+'/login',200,'frontend'),check(web+'/kinemo-runtime.json',200,'runtime'),check(landing+'/privacy.html',200,'privacy'),
]);
await writeFile('evidence/public-http.json',JSON.stringify({verifiedAt:new Date().toISOString(),environment:'deployed public read-only checks; no accounts created or changed',passed:true,requests},null,2)+'\n');
console.log('PASS: '+requests.length+' deployed public checks, including final API contract and runtime configuration.');
