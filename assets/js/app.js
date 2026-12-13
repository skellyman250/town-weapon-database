const records=[];
const grid=document.querySelector('#weapon-grid');
const search=document.querySelector('#search');
const category=document.querySelector('#category');
const empty=document.querySelector('#empty-state');
function render(){const term=search.value.trim().toLowerCase();const selected=category.value;const filtered=records.filter(item=>(selected==='all'||item.category===selected)&&item.name.toLowerCase().includes(term));grid.innerHTML=filtered.map(item=>`<article class="weapon-card"><span class="category">${item.category}</span><h3>${item.name}</h3><p>${item.description}</p><span class="status">${item.status}</span></article>`).join('');empty.hidden=filtered.length>0;document.querySelector('#weapon-count').textContent=`${records.length} RECORDS`;}
search.addEventListener('input',render);category.addEventListener('change',render);
fetch('database/weapons.json').then(response=>{if(!response.ok)throw new Error('Weapon data unavailable');return response.json()}).then(data=>{records.push(...data.weapons);const categories=[...new Set(records.map(item=>item.category))].sort();for(const value of categories){const option=document.createElement('option');option.value=value;option.textContent=value;category.append(option)}render()}).catch(()=>{empty.hidden=false;empty.textContent='Weapon catalogue is being prepared. Please check back after the next database update.'});
