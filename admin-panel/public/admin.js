let csrfToken="";
const $=id=>document.getElementById(id);
async function request(url,options={}){const headers={...(options.headers||{})};if(csrfToken)headers["x-csrf-token"]=csrfToken;if(options.body&&!(options.body instanceof FormData))headers["Content-Type"]="application/json";const r=await fetch(url,{...options,headers,credentials:"same-origin"});const data=await r.json().catch(()=>({}));if(!r.ok)throw new Error(data.error||"درخواست ناموفق بود");return data}
function status(s){$("status").textContent=s}
async function loadCatalog(){const maker=$("maker").value;const data=await request("/api/catalog/"+maker);$("catalog").value=JSON.stringify(data,null,2);status("کاتالوگ "+maker+" دریافت شد.")}
async function init(){try{const s=await request("/api/session");csrfToken=s.csrfToken;$("auth").textContent="مدیر واردشده: "+s.login;$("workspace").classList.remove("hidden");await loadCatalog()}catch(e){status("برای استفاده از پنل، ابتدا با حساب مجاز GitHub وارد شوید.")}}
$("load").onclick=()=>loadCatalog().catch(e=>status(e.message));
$("save").onclick=async()=>{try{const data=JSON.parse($("catalog").value);const r=await request("/api/catalog/"+$("maker").value,{method:"PUT",body:JSON.stringify(data)});status(r.message);await loadCatalog()}catch(e){status(e.message)}};
$("uploadImage").onclick=async()=>{try{const id=$("imageVehicle").value.trim(),file=$("imageFile").files[0];if(!id||!file)throw new Error("شناسه خودرو و تصویر را انتخاب کنید");const form=new FormData();form.append("image",file);const r=await fetch("/api/image/"+$("maker").value+"/"+encodeURIComponent(id),{method:"POST",headers:{"x-csrf-token":csrfToken},body:form});const data=await r.json();if(!r.ok)throw new Error(data.error||"آپلود ناموفق");status("تصویر ثبت شد: "+data.image_url);await loadCatalog()}catch(e){status(e.message)}};
$("publishPackage").onclick=async()=>{try{const id=$("packageVehicle").value.trim(),pkg=JSON.parse($("packageJson").value);if(!id)throw new Error("شناسه خودرو را وارد کنید");const r=await request("/api/package/"+$("maker").value+"/"+encodeURIComponent(id),{method:"POST",body:JSON.stringify(pkg)});status("بسته منتشر شد. SHA-256: "+r.sha256);await loadCatalog()}catch(e){status(e.message)}};
$("logout").onclick=async()=>{try{await request("/auth/logout",{method:"POST"});location.href="/"}catch(e){status(e.message)}};
init();
