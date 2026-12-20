(function(){
  let result={};
  try {
    if ($request.method!=='GET' ||
        !/^https:\/\/api\.lxyaizyn\.cn(?::443)?\/api\/index\/checkAdFree(?:\?|$)/.test($request.url)) return;
    if ($response.status && !/\b200\b/.test(String($response.status))) return;
    const raw=$response.body, obj=JSON.parse(raw);
    if(!obj || !obj.data || Array.isArray(obj.data) || typeof obj.data.adFree!=='boolean')return;
    if(obj.data.adFree) return;
    const next=raw.replace(/("adFree"\s*:\s*)false\b/,'$1true');
    obj.data.adFree=true;
    if (next!==raw && JSON.stringify(JSON.parse(next))===JSON.stringify(obj)){
      result={body:next};
    }
  }catch(_){
    // Pass through unrecognized responses.
  }finally{
    $done(result);
  }
})();
