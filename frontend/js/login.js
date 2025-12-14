document.addEventListener('DOMContentLoaded', ()=>{
  const form=document.getElementById('loginForm');
  const backend = localStorage.getItem('backend_url') || 'http://localhost:5000';
  if(form){
    form.addEventListener('submit', async (e)=>{
      e.preventDefault();
      const email=document.getElementById('email').value.trim();
      const password=document.getElementById('password').value.trim();
      try{
        const res = await fetch(backend + '/api/auth/login', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ email, password })});
        const data = await res.json();
        if(!res.ok) return alert(data.msg || 'Login failed');
        saveAuth(data.token, data.user);
        window.location.href='index.html';
      } catch (err){ console.error(err); alert('Server error'); }
    });
    document.getElementById('googleLogin').addEventListener('click', ()=> window.location.href = (localStorage.getItem('backend_url')||'http://localhost:5000') + '/api/auth/google');
  }
});
