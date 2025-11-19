if (!localStorage.getItem('donfermin_users')) {
  const preset = [
    { username: 'cliente', password: '1234', role: 'cliente' },
    { username: 'propietario', password: '5678', role: 'propietario' },
    { username: 'proveedor', password: '9012', role: 'proveedor' }
  ];
  localStorage.setItem('donfermin_users', JSON.stringify(preset));
}
if (!localStorage.getItem('donfermin_products')) {
  const products = [
    { id: 'medialuna', name: 'Medialuna de manteca', category: 'facturas', price: 1000, promo: '3x2500', stock: 24, img: 'images/medialuna.webp' },
    { id: 'canelon', name: 'Cañoncitos dulce', category: 'facturas', price: 1500, promo: '2x3000', stock: 12, img: 'images/canone.webp' },
    { id: 'pan_frances', name: 'Pan Francés', category: 'panes', price: 800, promo: '3x2000', stock: 40, img: 'images/baguette.webp' },
    { id: 'pan_integral', name: 'Pan Integral', category: 'panes', price: 1200, promo: '2x2000', stock: 28, img: 'images/integral.webp' }
  ];
  localStorage.setItem('donfermin_products', JSON.stringify(products));
}
if (!localStorage.getItem('donfermin_materias')) {
  const materias = [
    { name: 'Harina 000', required: 120, unit: 'kg', stock: 40, freq: 'Semanal', priority: 'Alta' },
    { name: 'Levadura', required: 20, unit: 'kg', stock: 8, freq: 'Semanal', priority: 'Alta' },
    { name: 'Azúcar', required: 50, unit: 'kg', stock: 20, freq: 'Semanal', priority: 'Alta' }
  ];
  localStorage.setItem('donfermin_materias', JSON.stringify(materias));
}
if (!localStorage.getItem('donfermin_contacts')) {
  const contacts = [
    { name: 'Molinos Río de la Plata', product: 'Harinas', phone: '+54 11 4567-8901', email: 'ventas@molinos.com', location: 'Buenos Aires' },
    { name: 'Lácteos del Sur', product: 'Leche y Quesos', phone: '+54 11 3210-1122', email: 'contacto@lacteosdelsur.com', location: 'Mar del Plata' }
  ];
  localStorage.setItem('donfermin_contacts', JSON.stringify(contacts));
}
if (!localStorage.getItem('donfermin_pedidos')) {
  const pedidos = [
    { id: '#2025-034', date: '11/11/2025', product: 'Harina 000', qty: '100 kg', status: 'En preparación', eta: '14/11/2025' }
  ];
  localStorage.setItem('donfermin_pedidos', JSON.stringify(pedidos));
}
function applyThemeFromStorage() {
  const themeLink = document.getElementById('theme');
  const theme = localStorage.getItem('donfermin_theme') || 'css/style.css';
  themeLink.setAttribute('href', theme);
}
function toggleTheme() {
  const themeLink = document.getElementById('theme');
  const current = themeLink.getAttribute('href');
  const next = current.endsWith('style.css') ? 'css/style-dark.css' : 'css/style.css';
  themeLink.setAttribute('href', next);
  localStorage.setItem('donfermin_theme', next);
}
function requireRole(role) {
  const session = JSON.parse(localStorage.getItem('donfermin_session') || 'null');
  if (!session || session.role !== role) {
    window.location.href = 'index.html';
    return false;
  }
  return true;
}
function logout() {
  localStorage.removeItem('donfermin_session');
  window.location.href = 'index.html';
}
document.addEventListener('DOMContentLoaded', function(){
  applyThemeFromStorage();
  const toggle = document.getElementById('theme-toggle');
  if (toggle) toggle.addEventListener('click', toggleTheme);
  const logoutBtn = document.getElementById('logout');
  if (logoutBtn) logoutBtn.addEventListener('click', logout);
  const loginForm = document.getElementById('login-form');
  if (loginForm) {
    loginForm.addEventListener('submit', function(e){
      e.preventDefault();
      const user = document.getElementById('login-user').value.trim();
      const pass = document.getElementById('login-pass').value.trim();
      const users = JSON.parse(localStorage.getItem('donfermin_users'));
      const found = users.find(u => u.username === user && u.password === pass);
      if (found) {
        localStorage.setItem('donfermin_session', JSON.stringify({ username: found.username, role: found.role }));
        if (found.role === 'cliente') window.location.href = 'cliente.html';
        else if (found.role === 'propietario') window.location.href = 'propietario.html';
        else if (found.role === 'proveedor') window.location.href = 'proveedor.html';
      } else {
        alert('Credenciales inválidas');
      }
    });
  }
  const regForm = document.getElementById('register-form');
  if (regForm) {
    regForm.addEventListener('submit', function(e){
      e.preventDefault();
      const username = document.getElementById('reg-username').value.trim();
      const password = document.getElementById('reg-password').value.trim();
      const role = document.getElementById('reg-role').value;
      const users = JSON.parse(localStorage.getItem('donfermin_users'));
      if (users.find(u => u.username === username)) { alert('Usuario ya existe'); return; }
      users.push({ username, password, role });
      localStorage.setItem('donfermin_users', JSON.stringify(users));
      alert('Cuenta creada. Iniciá sesión.');
      regForm.reset();
    });
  }
  if (window.location.pathname.endsWith('cliente.html')) {
    if (!requireRole('cliente')) return;
    const products = JSON.parse(localStorage.getItem('donfermin_products'));
    const facturasBody = document.getElementById('facturas-body');
    const panesBody = document.getElementById('panes-body');
    function createRow(p){
      const tr = document.createElement('tr');
      tr.setAttribute('data-id', p.id);
      tr.innerHTML = '<td><img src="'+p.img+'" alt="'+p.name+'"></td><td>'+p.name+'</td><td>$'+p.price+'</td><td>'+p.promo+'</td><td>'+p.stock+'</td><td><input type="number" class="qty" value="1" min="1"></td><td><button class="add">Agregar</button></td>';
      return tr;
    }
    products.forEach(p => {
      if (p.category === 'facturas') facturasBody.appendChild(createRow(p));
      if (p.category === 'panes') panesBody.appendChild(createRow(p));
    });
    let cart = JSON.parse(localStorage.getItem('donfermin_cart') || '[]');
    function updateCartUI(){
      const list = document.getElementById('cart-list');
      const lines = document.getElementById('lines');
      const units = document.getElementById('units');
      const totalEl = document.getElementById('total');
      list.innerHTML = '';
      if (!cart.length) { list.innerHTML = '<li class="empty">Aún no agregó productos.</li>'; lines.textContent='0'; units.textContent='0'; totalEl.textContent='0'; document.getElementById('finish').disabled=true; return; }
      let total = 0, totalUnits = 0;
      cart.forEach(item=>{
        const li = document.createElement('li');
        li.textContent = item.name + ' × ' + item.qty + ' = $' + (item.qty * item.price);
        list.appendChild(li);
        total += item.qty * item.price;
        totalUnits += item.qty;
      });
      lines.textContent = cart.length;
      units.textContent = totalUnits;
      totalEl.textContent = total;
      document.getElementById('finish').disabled = false;
      localStorage.setItem('donfermin_cart', JSON.stringify(cart));
    }
    document.body.addEventListener('click', function(e){
      if (e.target && e.target.classList.contains('add')) {
        const tr = e.target.closest('tr');
        const id = tr.getAttribute('data-id');
        const qtyInput = tr.querySelector('.qty');
        const qty = Math.max(1, parseInt(qtyInput.value || '1',10));
        const prod = products.find(x=>x.id===id);
        const existing = cart.find(c=>c.id===id);
        if (existing) existing.qty += qty; else cart.push({ id: prod.id, name: prod.name, price: prod.price, qty });
        updateCartUI();
      }
    });
    const finishBtn = document.getElementById('finish');
    if (finishBtn) {
      finishBtn.addEventListener('click', function(){
        cart = [];
        localStorage.setItem('donfermin_cart', JSON.stringify(cart));
        updateCartUI();
        document.getElementById('message').hidden = false;
      });
    }
    cart = JSON.parse(localStorage.getItem('donfermin_cart') || '[]');
    updateCartUI();
    const logoutBtn = document.getElementById('logout');
    if (logoutBtn) logoutBtn.addEventListener('click', logout);
  }
  if (window.location.pathname.endsWith('propietario.html')) {
    if (!requireRole('propietario')) return;
    const products = JSON.parse(localStorage.getItem('donfermin_products'));
    const tbody = document.querySelector('#admin-products-table tbody');
    function renderProducts(){
      tbody.innerHTML = '';
      products.forEach(p=>{
        const tr = document.createElement('tr');
        tr.innerHTML = '<td><img src="'+p.img+'" alt="'+p.name+'" width="70"></td><td>'+p.name+'</td><td><input class="price-input" value="'+p.price+'"></td><td><span class="stock-value">'+p.stock+'</span></td><td><input class="stock-input" value="'+p.stock+'"></td><td><button class="save">Guardar</button> <button class="delete">Eliminar</button></td>';
        tr.setAttribute('data-id', p.id);
        tbody.appendChild(tr);
      });
      document.getElementById('total-products').textContent = products.length;
      const avg = Math.round(products.reduce((s,x)=>s+Number(x.stock),0)/products.length) || 0;
      document.getElementById('avg-stock').textContent = avg;
      const low = products.filter(x=>Number(x.stock) < 10).length;
      document.getElementById('low-stock').textContent = low;
      document.getElementById('promos').textContent = products.filter(x=>x.promo).length;
    }
    renderProducts();
    document.body.addEventListener('click', function(e){
      if (e.target && e.target.classList.contains('save')) {
        const tr = e.target.closest('tr');
        const id = tr.getAttribute('data-id');
        const price = Number(tr.querySelector('.price-input').value || 0);
        const stock = Number(tr.querySelector('.stock-input').value || 0);
        const prod = products.find(p=>p.id===id);
        if (prod) { prod.price = price; prod.stock = stock; localStorage.setItem('donfermin_products', JSON.stringify(products)); renderProducts(); alert('Guardado'); }
      }
      if (e.target && e.target.classList.contains('delete')) {
        const tr = e.target.closest('tr');
        const id = tr.getAttribute('data-id');
        const idx = products.findIndex(p=>p.id===id);
        if (idx>-1) { products.splice(idx,1); localStorage.setItem('donfermin_products', JSON.stringify(products)); renderProducts(); alert('Eliminado'); }
      }
    });
    const newForm = document.getElementById('new-product-form');
    if (newForm) {
      newForm.addEventListener('submit', function(e){
        e.preventDefault();
        const data = new FormData(newForm);
        const name = data.get('name').trim();
        const price = Number(data.get('price'));
        const stock = Number(data.get('stock'));
        const category = data.get('category');
        const image = data.get('image') || 'img/default.jpg';
        const id = name.toLowerCase().replace(/\s+/g,'_') + '_' + Date.now();
        products.push({ id, name, category, price, promo: '', stock, img: image });
        localStorage.setItem('donfermin_products', JSON.stringify(products));
        newForm.reset();
        renderProducts();
        alert('Producto agregado');
      });
    }
    const logoutBtn = document.getElementById('logout');
    if (logoutBtn) logoutBtn.addEventListener('click', logout);
  }
  if (window.location.pathname.endsWith('proveedor.html')) {
    if (!requireRole('proveedor')) return;
    const materias = JSON.parse(localStorage.getItem('donfermin_materias'));
    const contactos = JSON.parse(localStorage.getItem('donfermin_contacts'));
    const pedidos = JSON.parse(localStorage.getItem('donfermin_pedidos'));
    const matBody = document.querySelector('#materias-table tbody');
    const contBody = document.querySelector('#contactos-table tbody');
    const pedBody = document.querySelector('#pedidos-table tbody');
    materias.forEach(m=>{ const tr=document.createElement('tr'); tr.innerHTML='<td>'+m.name+'</td><td>'+m.required+'</td><td>'+m.unit+'</td><td>'+m.stock+'</td><td>'+m.priority+'</td>'; matBody.appendChild(tr);});
    contactos.forEach(c=>{ const tr=document.createElement('tr'); tr.innerHTML='<td>'+c.name+'</td><td>'+c.product+'</td><td>'+c.phone+'</td><td>'+c.email+'</td><td>'+c.location+'</td>'; contBody.appendChild(tr);});
    pedidos.forEach(p=>{ const tr=document.createElement('tr'); tr.innerHTML='<td>'+p.id+'</td><td>'+p.date+'</td><td>'+p.product+'</td><td>'+p.qty+'</td><td>'+p.status+'</td><td>'+p.eta+'</td>'; pedBody.appendChild(tr);});
    const msgForm = document.getElementById('msg-form');
    if (msgForm) {
      msgForm.addEventListener('submit', function(e){
        e.preventDefault();
        const data = new FormData(msgForm);
        const msg = data.get('msg').trim();
        const messages = JSON.parse(localStorage.getItem('donfermin_messages') || '[]');
        messages.push({ from: JSON.parse(localStorage.getItem('donfermin_session')||'{}').username || 'proveedor', text: msg, date: new Date().toISOString() });
        localStorage.setItem('donfermin_messages', JSON.stringify(messages));
        msgForm.reset();
        alert('Mensaje enviado');
      });
    }
    const logoutBtn = document.getElementById('logout');
    if (logoutBtn) logoutBtn.addEventListener('click', logout);
  }
});
