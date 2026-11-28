import './style.css';

const app = document.querySelector('#app');
app.innerHTML = `
  <header class="topbar">
    <div class="brand"><div class="brand-icon">🧪</div><div><h1>BioChem Lab Calculator</h1><p>Laboratory calculation toolkit</p></div></div>
    <span class="platform">Android • Windows</span>
  </header>
  <main>
    <section class="welcome"><h2>Laboratory Calculations</h2><p>Select a calculation, enter the values, and calculate.</p></section>
    <nav class="tabs" role="tablist">
      <button class="tab active" data-tab="concentration">Concentration</button>
      <button class="tab" data-tab="dilution">Dilution</button>
      <button class="tab" data-tab="absorbance">Absorbance</button>
      <button class="tab" data-tab="conversion">Unit Conversion</button>
    </nav>
    <section class="panel" id="panel"></section>
    <section class="disclaimer"><strong>Important:</strong> Verify calculations, units, assay instructions, and laboratory SOPs before using results clinically.</section>
  </main>
  <footer>BioChem Lab Calculator · Offline-ready calculation interface</footer>
`;

const panel = document.querySelector('#panel');
const views = {
 concentration: `<h3>Concentration from absorbance</h3><p class="muted">Calculate sample concentration using a standard calibration relationship.</p>
   <div class="grid"><label>Sample absorbance<input id="abs" type="number" step="any" placeholder="e.g. 0.420"></label><label>Standard absorbance<input id="stdabs" type="number" step="any" placeholder="e.g. 0.600"></label><label>Standard concentration<input id="stdconc" type="number" step="any" placeholder="e.g. 100"></label><label>Unit<input id="concunit" value="mg/dL"></label></div>
   <button class="primary" id="calculate">Calculate concentration</button><div class="result" id="result">Result will appear here</div><small class="muted">Assumes linear response and zero intercept: sample concentration = (sample absorbance ÷ standard absorbance) × standard concentration.</small>`,
 dilution: `<h3>Dilution calculator (C₁V₁ = C₂V₂)</h3><p class="muted">Find the volume of stock solution required.</p><div class="grid"><label>Stock concentration C₁<input id="c1" type="number" step="any" placeholder="Stock concentration"></label><label>Desired concentration C₂<input id="c2" type="number" step="any" placeholder="Final concentration"></label><label>Final volume V₂<input id="v2" type="number" step="any" placeholder="Final volume"></label><label>Volume unit<input id="vunit" value="mL"></label></div><button class="primary" id="calculate">Calculate dilution</button><div class="result" id="result">Result will appear here</div>`,
 absorbance: `<h3>Beer–Lambert law</h3><p class="muted">A = ε × l × c</p><div class="grid"><label>Absorbance (A)<input id="a" type="number" step="any" placeholder="Absorbance"></label><label>Molar absorptivity (ε)<input id="e" type="number" step="any" placeholder="L/mol·cm"></label><label>Path length (l)<input id="l" type="number" step="any" value="1"></label><label>Concentration unit<label class="unitbox">mol/L</label></label></div><button class="primary" id="calculate">Calculate concentration</button><div class="result" id="result">Result will appear here</div>`,
 conversion: `<h3>Common unit conversion</h3><p class="muted">Convert between common biochemical units.</p><div class="grid"><label>Analyte<select id="analyte"><option value="glucose">Glucose</option><option value="cholesterol">Cholesterol</option><option value="urea">Urea</option><option value="creatinine">Creatinine</option></select></label><label>Value<input id="value" type="number" step="any" placeholder="Enter value"></label><label>Convert from<select id="from"><option>mg/dL</option><option>mmol/L</option><option>µmol/L</option></select></label><label>Convert to<select id="to"><option>mmol/L</option><option>mg/dL</option><option>µmol/L</option></select></label></div><button class="primary" id="calculate">Convert</button><div class="result" id="result">Result will appear here</div><small class="muted">Conversion factors are analyte-specific. Confirm local reporting units.</small>`
};
function show(tab){ panel.innerHTML=views[tab]; document.querySelectorAll('.tab').forEach(b=>b.classList.toggle('active',b.dataset.tab===tab)); bind(tab); }
document.querySelectorAll('.tab').forEach(b=>b.addEventListener('click',()=>show(b.dataset.tab)));
function num(id){ return Number(document.getElementById(id).value); }
function out(text){ const el=document.querySelector('#result'); el.innerHTML=text; }
function bind(tab){
 document.querySelector('#calculate').addEventListener('click',()=>{
  if(tab==='concentration'){
   const a=num('abs'), s=num('stdabs'), c=num('stdconc'), u=document.querySelector('#concunit').value.trim();
   if(![a,s,c].every(Number.isFinite)||s===0){out('Please enter valid values. Standard absorbance cannot be zero.');return;}
   out(`<strong>${((a/s)*c).toLocaleString(undefined,{maximumFractionDigits:6})} ${u}</strong>`);
  } else if(tab==='dilution'){
   const c1=num('c1'), c2=num('c2'), v2=num('v2'), u=document.querySelector('#vunit').value.trim();
   if(![c1,c2,v2].every(Number.isFinite)||c1===0){out('Please enter valid values. Stock concentration cannot be zero.');return;}
   const v1=c2*v2/c1; out(`<strong>Stock volume (V₁): ${v1.toLocaleString(undefined,{maximumFractionDigits:6})} ${u}</strong><br> diluent volume: ${(v2-v1).toLocaleString(undefined,{maximumFractionDigits:6})} ${u}`);
  } else if(tab==='absorbance'){
   const a=num('a'), e=num('e'), l=num('l'); if(![a,e,l].every(Number.isFinite)||e===0||l===0){out('Please enter valid values; ε and path length cannot be zero.');return;}
   out(`<strong>Concentration: ${(a/(e*l)).toLocaleString(undefined,{maximumFractionDigits:8})} mol/L</strong>`);
  } else {
   const analyte=document.querySelector('#analyte').value, value=num('value'), from=document.querySelector('#from').value, to=document.querySelector('#to').value;
   if(!Number.isFinite(value)){out('Please enter a valid value.');return;}
   const factors={glucose:0.0555,cholesterol:0.02586,urea:0.1665,creatinine:0.0884};
   let mmol;
   if(from==='mmol/L') mmol=value;
   else if(from==='mg/dL') mmol=value*factors[analyte];
   else if(from==='µmol/L') mmol=value/1000;
   let result;
   if(to==='mmol/L') result=mmol;
   else if(to==='mg/dL') result=mmol/factors[analyte];
   else result=mmol*1000;
   out(`<strong>${result.toLocaleString(undefined,{maximumFractionDigits:6})} ${to}</strong>`);
  }
 });
}
show('concentration');
