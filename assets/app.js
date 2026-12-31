const $ = (selector) => document.querySelector(selector);
const state = { opportunities: [] };
const modeLabel = (value) => ({remote:"Remote",hybrid:"Hybrid",onsite:"On-site"}[value] || value || "Not specified");
const typeLabel = (value) => ({internship:"Internship",full_time:"Full-time",contract:"Contract"}[value] || value || "Not specified");
const dateLabel = (value) => value ? new Date(value + "T00:00:00Z").toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric",timeZone:"UTC"}) : "Not specified";
const experienceLabel = (value) => {
  if (!value || (value.min === 0 && value.max === 0)) return "Fresher / 0 years";
  if (value.min == null && value.max == null) return "Not specified";
  const min = value.min == null ? 0 : value.min;
  const max = value.max == null ? null : value.max;
  const years = n => n % 12 === 0 ? `${n/12} yr${n===12?"":"s"}` : `${n} months`;
  return max == null ? `${years(min)}+` : min === 0 ? `Up to ${years(max)}` : `${years(min)}–${years(max)}`;
};
function isStale(item) {
  const checked = new Date(item.last_checked + "T00:00:00Z");
  return !Number.isFinite(checked.getTime()) || (Date.now() - checked.getTime()) > 30*86400000;
}
function searchable(item) {
  const location = typeof item.location === "string" ? item.location : [item.location?.city,item.location?.state,item.location?.country].filter(Boolean).join(" ");
  return [item.company,item.title,location,item.work_mode,item.employment_type,...(item.skills||[])].join(" ").toLowerCase();
}
function matches(item) {
  const q = $("#search").value.trim().toLowerCase();
  const mode = $("#mode").value, type = $("#type").value, exp = $("#experience").value;
  const max = item.experience_months?.max;
  return (!q || searchable(item).includes(q)) && (!mode || item.work_mode === mode) && (!type || item.employment_type === type) && (!exp || (max != null && max <= Number(exp)));
}
function card(item) {
  const stale = isStale(item);
  const loc = typeof item.location === "string" ? item.location : [item.location?.city,item.location?.state,item.location?.country].filter(Boolean).join(", ");
  const skills = (item.skills || []).map(s => `<span class="skill">${escapeHtml(s)}</span>`).join("");
  const status = stale ? '<span class="status stale">Recheck needed</span>' : '<span class="status fresh">Recently checked</span>';
  const grad = item.graduation_year_requirement || "Not specified";
  return `<article class="job-card"><div class="card-top"><span class="company">${escapeHtml(item.company)}</span>${status}</div><h3>${escapeHtml(item.title)}</h3><div class="meta"><span>⌖ ${escapeHtml(loc || "Location not specified")}</span><span>${escapeHtml(modeLabel(item.work_mode))}</span><span>${escapeHtml(typeLabel(item.employment_type))}</span></div><p class="job-details"><b>Experience:</b> ${escapeHtml(experienceLabel(item.experience_months))}<br><b>Graduation year:</b> ${escapeHtml(grad)}</p><div class="skills">${skills}</div><div class="card-bottom"><span class="checked">Checked ${dateLabel(item.last_checked)}</span><a class="apply-link" href="${escapeAttr(item.source_url)}" target="_blank" rel="noopener noreferrer">Official listing ↗</a></div></article>`;
}
function escapeHtml(value) { return String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }
function escapeAttr(value) { return escapeHtml(value); }
function sortItems(items) {
  const sort = $("#sort").value;
  return [...items].sort((a,b) => {
    if (sort === "company") return String(a.company || "").localeCompare(String(b.company || ""));
    if (sort === "title") return String(a.title || "").localeCompare(String(b.title || ""));
    return String(b.last_checked || "").localeCompare(String(a.last_checked || ""));
  });
}
function render() {
  const list = sortItems(state.opportunities.filter(matches));
  $("#opportunity-list").innerHTML = list.map(card).join("");
  $("#empty").hidden = list.length !== 0;
  $("#opportunity-list").hidden = list.length === 0;
  $("#result-count").textContent = `Showing ${list.length} of ${state.opportunities.length} opportunities`;
  $("#total-count").textContent = state.opportunities.length;
}
function clearFilters() {
  $("#search").value = "";
  $("#mode").value = "";
  $("#type").value = "";
  $("#experience").value = "";
  render();
}
async function init() {
  $("#year").textContent = new Date().getFullYear();
  try {
    const response = await fetch("data/opportunities.json", {cache:"no-store"});
    if (!response.ok) throw new Error("Could not load the opportunity data.");
    const data = await response.json();
    if (!Array.isArray(data)) throw new Error("Opportunity data must be a list.");
    state.opportunities = data;
    const newest = data.map(x => x.last_checked).filter(Boolean).sort().at(-1);
    $("#updated-label").textContent = newest ? `Latest check recorded: ${dateLabel(newest)}` : "No check date available";
    render();
  } catch (error) {
    $("#opportunity-list").innerHTML = '<div class="loading-card">Listings could not be loaded. Please refresh or check back later.</div>';
    $("#result-count").textContent = "Unable to load listings";
    $("#updated-label").textContent = "Data unavailable";
    console.error(error);
  }
}
["search","mode","type","experience"].forEach(id => $("#"+id).addEventListener(id==="search"?"input":"change",render));
$("#sort").addEventListener("change",render);
$("#reset").addEventListener("click",clearFilters);
$("#empty-reset").addEventListener("click",clearFilters);
init();