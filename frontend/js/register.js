// document.addEventListener('DOMContentLoaded', ()=>{
//   const form=document.getElementById('registerForm');
//   const backend = localStorage.getItem('backend_url') || 'http://localhost:5000';
//   if(form){
//     form.addEventListener('submit', async (e)=>{
//       e.preventDefault();
//       const name=document.getElementById('name').value.trim();
//       const email=document.getElementById('email').value.trim();
//       const password=document.getElementById('password').value.trim();
//       try{
//         const res = await fetch(backend + '/api/auth/register', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ name, email, password })});
//         const data = await res.json();
//         if(!res.ok) return alert(data.msg || 'Register failed');
//         saveAuth(data.token, data.user);
//         window.location.href='index.html';
//       } catch (err){ console.error(err); alert('Server error'); }
//     });
//     document.getElementById('googleSign').addEventListener('click', ()=> window.location.href = (localStorage.getItem('backend_url')||'http://localhost:5000') + '/api/auth/google');
//   }
// });


// document.getElementById("registerForm").addEventListener("submit", async (e) => {
//     e.preventDefault();

//     const name = document.getElementById("name").value.trim();
//     const email = document.getElementById("email").value.trim();
//     const password = document.getElementById("password").value.trim();

//     if (!name || !email || !password) {
//         alert("All fields are required");
//         return;
//     }

//     try {
//         const res = await fetch("http://localhost:5000/api/auth/register", {
//             method: "POST",
//             headers: {
//                 "Content-Type": "application/json"
//             },
//             body: JSON.stringify({ name, email, password })
//         });

//         const data = await res.json();

//         if (!res.ok) {
//             alert(data.msg || "Server error");
//             return;
//         }

//         // Save token and user
//         localStorage.setItem("token", data.token);
//         localStorage.setItem("user", JSON.stringify(data.user));

//         alert("Registered successfully!");
//         window.location.href = "login.html";

//     } catch (err) {
//         console.error(err);
//         alert("Network error");
//     }
// });


document.getElementById("registerForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    try {
        const res = await fetch("http://localhost:5000/api/auth/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ name, email, password })
        });

        const data = await res.json();

        if (!res.ok) {
            alert(data.msg || "Server error");
            return;
        }

        alert("Registered successfully!");
        window.location.href = "login.html";

    } catch (err) {
        console.error("Network error:", err);
        alert("Network error");
    }
});
