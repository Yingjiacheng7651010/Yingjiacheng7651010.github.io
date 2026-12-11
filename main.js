const projects = [
  ['Agent-Hive','多智能体协作框架。按依赖分派任务，验收失败时自动回派。',['Python','LangGraph','SQLite'],[
    '把每个工作包的输入、输出和验收条件写成契约，由主控智能体分配给不同角色。',
    '用 SQLite 保存检查点，中途退出后可以从已完成的工作继续。',
    '从 Pydantic 模型导出 JSON Schema，在持续集成中检查契约变更。']],
  ['RAGForge','文档检索与问答平台。结合关键词和语义检索，让回答能追溯到原文。',['Python','FastAPI','Milvus'],[
    '用 BM25 查找编号、专有名词等精确匹配项，同时用向量检索找到语义相关的段落。',
    '通过 RRF 合并两路排名，可按需启用重排模型。',
    '保留回答对应的文档引用，检索质量不足时限制重试次数。']],
  ['AgentOps','知识库智能体评测工具。用 30 道固定问题检查回答，回看每一步工具调用。',['Python','SQL','Agent'],[
    '为每道题保存标准答案片段，自动核对回答并统计执行步数。',
    'SQL 查询无法匹配时转向文档检索，没有证据时明确说明未找到答案。',
    '用离线规则规划器重复跑同一组问题，便于对照前后两次结果。']],
  ['APIBeacon','用 YAML 编写接口用例，自动生成报告，标出本次新增和已修复的失败项。',['Python','YAML','CI'],[
    '把请求和断言放进用例文件，修改用例时无需改动执行引擎。',
    '在失败报告中并排展示期望值和实际值，并与上次结果比较。']],
  ['SaaSBase','多租户后台框架。将租户隔离和角色权限写进集成测试。',['Java','Spring Boot','Maven'],[
    '在请求开始时设置租户上下文，在请求结束后清理，数据查询按租户过滤。',
    '用六项集成测试覆盖数据隔离、角色权限和线程复用等场景。']],
  ['Sleep-Thinking','给智能体用的分层知识库。先读取简短索引，需要细节时再打开原始笔记。',['Obsidian','Markdown'],[
    '用精简的元数据索引记录有哪些知识，减少每次会话必须加载的内容。',
    '根据当前意图选择相关信息，必要时深入检索 Obsidian 中的原文。']]
];
const $=s=>document.querySelector(s);
const account='https://github.com/Yingjiacheng7651010/';
const grid=$('#grid'), modal=$('#detail');
function node(tag,cls,txt){
  const item=document.createElement(tag);
  if(cls)item.className=cls;
  if(txt)item.textContent=txt;
  return item;
}
function stack(el,values){
  el.replaceChildren(...values.map(t=>node('span','',t)));
}
function show([name,summary,tags,items]){
  $('#projectName').textContent=name;
  $('#projectIcon').src=name.toLowerCase()+'.svg';
  $('#description').textContent=summary;
  $('#features').replaceChildren(...items.map(t=>node('li','',t)));
  stack($('#tools'),tags);
  $('#repo').href=account+name.toLowerCase();
  modal.showModal();
  modal.scrollTop=0;
}
projects.forEach((project,i)=>{
  const [name,summary,tags]=project;
  const card=node('article','card');
  const head=node('div','card-top');
  const icon=node('img');
  icon.src=name.toLowerCase()+'.svg';icon.width=44;icon.height=44;icon.alt='';
  const title=node('h3'), open=node('button','',name);
  open.type='button';open.setAttribute('aria-haspopup','dialog');
  open.addEventListener('click',()=>show(project));title.append(open);
  const link=node('a','repo-link');
  link.href=account+name.toLowerCase();link.setAttribute('aria-label',name+' 的 GitHub 仓库');
  link.innerHTML='<svg aria-hidden="true"><use href="#github"/></svg>';
  head.append(icon,title,link);
  const tech=node('div','stack');stack(tech,tags);
  card.append(head,node('p','',summary),tech);
  card.hidden=i>2;
  grid.append(card);
});
$('#showall').onclick=function(){
  const expand=this.getAttribute('aria-expanded')==='false';
  this.setAttribute('aria-expanded',String(expand));
  this.textContent=expand?'收起项目':'全部项目 ('+projects.length+')';
  $('#projectTitle').textContent=expand?'全部项目':'精选项目';
  [...grid.children].slice(3).forEach(el=>el.hidden=!expand);
};
modal.addEventListener('click',e=>{
  const r=modal.getBoundingClientRect();
  if(e.target===modal&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))modal.close();
});
const root=document.documentElement, scheme=matchMedia('(prefers-color-scheme: dark)');
function updateTheme(){
  const dark=(root.dataset.theme|| (scheme.matches?'dark':'light'))==='dark';
  $('#theme').classList.toggle('night',dark);
  $('#theme').title=dark?'切换到浅色模式':'切换到深色模式';
  $('#theme').setAttribute('aria-label',$('#theme').title);
  return dark;
}
$('#theme').onclick=()=>{
  root.dataset.theme=updateTheme()?'light':'dark';
  try{localStorage.setItem('palette',root.dataset.theme)}catch{}
  updateTheme();
};
updateTheme();scheme.addEventListener('change',updateTheme);
function current(){
  const atEnd=scrollY>0 && innerHeight+scrollY>=document.documentElement.scrollHeight-3;
  const section=atEnd||$('#about').getBoundingClientRect().top<innerHeight*.34?'about':$('#projects').getBoundingClientRect().top<innerHeight*.34?'projects':'home';
  document.querySelectorAll('nav a').forEach(a=>{
    if(a.hash==='#'+section)a.setAttribute('aria-current','location');
    else a.removeAttribute('aria-current');
  });
}
addEventListener('scroll',current,{passive:true});addEventListener('resize',current);current();
