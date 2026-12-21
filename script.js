/* Legacy public-site helpers. No password or authentication is stored in browser code. */
let galleryImages = [
  {url:'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800',title:'शिक्षा अभियान'},
  {url:'https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=800',title:'स्वास्थ्य शिविर'},
  {url:'https://images.unsplash.com/photo-1544027993-37dbfe43562a?w=800',title:'सामाजिक सेवा'}
];
try { const saved=JSON.parse(localStorage.getItem('galleryImages')||'null'); if(Array.isArray(saved)) galleryImages=saved; } catch {}
function safeText(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function loadGallery(){const c=document.getElementById('galleryContainer');if(!c)return;c.replaceChildren();galleryImages.forEach(img=>{const item=document.createElement('div');item.className='gallery-item';const photo=document.createElement('img');photo.src=img.url;photo.alt=img.title||'Gallery image';const p=document.createElement('p');p.textContent=img.title||'';item.append(photo,p);c.append(item)});}
function showAdminLogin(){location.href='/portal/login.html'}
function closeAdmin(){const m=document.getElementById('adminModal');if(m)m.style.display='none'}
function adminLogin(){location.href='/portal/login.html'}
function adminLogout(){location.href='/portal/login.html'}
function addGalleryImage(){alert('Gallery management is being moved to the authenticated NGO portal.');}
function loadAdminGallery(){location.href='/portal/admin.html'}
function deleteImage(){alert('Gallery management is being moved to the authenticated NGO portal.');}
function payWithRazorpay(){alert('Online donations are not enabled in this build. Do not enter payment details until a verified server-side payment integration is configured.');}
function payCustom(){payWithRazorpay();}
function copyUPI(){const el=document.getElementById('upi-text');if(el&&navigator.clipboard)navigator.clipboard.writeText(el.textContent).then(()=>alert('UPI ID copied.'));}
function submitForm(event){event.preventDefault();alert('Please use the official contact details to submit your message.');event.target.reset();}
document.addEventListener('DOMContentLoaded',loadGallery);
