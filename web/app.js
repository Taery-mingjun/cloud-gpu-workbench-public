(async function(){
  const board=document.getElementById("leaderboard");
  const task=document.getElementById("task-filter");
  const gpu=document.getElementById("gpu-filter");
  const fidelity=document.getElementById("fidelity-filter");
  const count=document.getElementById("record-count");
  const updated=document.getElementById("updated-at");
  let rows=[];
  const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const fmt=(v,d=2)=>Number.isFinite(Number(v))?Number(v).toFixed(d):"—";
  function render(){
    const filtered=rows.filter(r=>(!task.value||r.task_family===task.value)&&(!fidelity.value||r.fidelity_tier===fidelity.value)&&(!gpu.value||r.gpu.toLowerCase().includes(gpu.value.toLowerCase())));
    count.textContent=filtered.length+" published champion"+(filtered.length===1?"":"s");
    if(!filtered.length){board.innerHTML='<div class="empty"><h2>No verified public champion yet</h2><p>No record currently matches these filters. This is intentional: unpublished, incomplete, or unverified measurements are not shown as winners.</p></div>';return;}
    board.innerHTML=filtered.map(r=>'<article class="entry"><div class="entry-head"><div><h2>'+esc(r.gpu)+' · '+esc(r.fidelity_tier)+'</h2><p>'+esc(r.task_family)+' · '+esc(r.model_matrix_name)+'</p></div><span class="tag">VERIFIED WINNER</span></div><div class="metrics"><div class="metric"><small>Accepted production / USD / hour</small><strong>'+fmt(r.efficiency_score,4)+'</strong></div><div class="metric"><small>Cost / accepted output</small><strong>$'+fmt(r.cost_usd_per_accepted_output,4)+'</strong></div><div class="metric"><small>Median time / accepted output</small><strong>'+fmt(r.median_seconds_per_accepted_output,1)+'s</strong></div><div class="metric"><small>Quality gate</small><strong>'+esc(r.quality_gate_id)+'</strong></div></div><p>Evidence: '+esc(r.evidence_level)+' · Benchmark: '+esc(r.benchmark_version)+' · Measured: '+esc(r.measured_at)+'</p></article>').join("");
  }
  try{
    const response=await fetch("data/leaderboard.json",{cache:"no-store"});
    if(!response.ok)throw new Error("HTTP "+response.status);
    const data=await response.json();
    rows=Array.isArray(data.records)?data.records:[];
    const tasks=[...new Set(rows.map(r=>r.task_family))].sort();
    tasks.forEach(t=>{const o=document.createElement("option");o.value=t;o.textContent=t;task.appendChild(o);});
    updated.textContent=data.generated_at?"Snapshot: "+data.generated_at:"";
    render();
  }catch(e){count.textContent="Could not load public data";board.innerHTML='<div class="empty"><h2>Leaderboard data unavailable</h2><p>'+esc(e.message)+'</p></div>';}
  [task,gpu,fidelity].forEach(el=>el.addEventListener("input",render));
})();