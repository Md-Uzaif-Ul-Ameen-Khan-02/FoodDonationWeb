function saveAuth(token,user){ localStorage.setItem('token', token); localStorage.setItem('user', JSON.stringify(user)); renderAuthLinks(); }
function logout(){ localStorage.removeItem('token'); localStorage.removeItem('user'); renderAuthLinks(); window.location.href='index.html'; }
function getUser(){ try{ const u = localStorage.getItem('user'); return u? JSON.parse(u): null; } catch(e){ return null; } }
function ensureLoggedIn(){ if(!localStorage.getItem('token')) window.location.href='login.html'; }
function renderAuthLinks(){ const auth=document.getElementById('auth-links'); if(!auth) return; const user=getUser(); auth.innerHTML=''; if(user){ const donate=document.createElement('a'); donate.href='donate.html'; donate.textContent='Donate'; auth.appendChild(donate); const my=document.createElement('a'); my.href='my.html'; my.textContent='My Donations'; auth.appendChild(my); if(user.role==='admin'){ const admin=document.createElement('a'); admin.href='admin.html'; admin.textContent='Admin'; auth.appendChild(admin); } const out=document.createElement('button'); out.textContent='Logout' ; out.onclick=logout; auth.appendChild(out); } else { auth.innerHTML='<a href="login.html">Login</a> <a href="register.html">Register</a>'; } }
if(!localStorage.getItem('backend_url')) localStorage.setItem('backend_url', 'http://localhost:5000');
document.addEventListener('DOMContentLoaded', ()=> renderAuthLinks());

document.getElementById("googleSign")?.addEventListener("click", () => {
  window.location.href = "http://localhost:5000/auth/google";
})