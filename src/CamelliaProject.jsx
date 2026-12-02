import {useEffect,useState} from 'react'
const nav=[['background','01','项目背景','BACKGROUND'],['pain','02','痛点诊断','PAIN POINTS'],['system','03','系统梳理','SYSTEM MAP'],['solution','04','解决方案','SOLUTION'],['delivery','05','落地过程','DELIVERY'],['result','06','成果复盘','RESULT']]
const go=id=>document.getElementById(id)?.scrollIntoView({behavior:'smooth',block:'start'})
const facts=[['行业','家居日用 · 收纳 / 厨房 / 清洁'],['渠道','天猫 / 京东 / 抖音 / 拼多多'],['合作模式','FDE 驻场共创'],['服务对象','电商运营部门']]
const flow=[['选品调研','数据手工汇总'],['详情页制作','文案与排版重复'],['主图与素材','多平台反复改图'],['客服答疑','话术靠个人经验'],['投放复盘','日报手工整理']]
const pains=[['01','效率偏慢','SLOW OUTPUT','详情页、主图、文案与客服话术大量依赖人工重复制作，旺季人手紧张，交付周期被拉长。'],['02','工具割裂','TOOL SILOS','每位员工各用各的 AI 工具，提示词与成果散落在个人电脑和聊天记录里，无法共享。'],['03','知识流失','KNOWLEDGE LOSS','员工离职后，经验、提示词和流程随之带走，新人只能重新摸索，磨合成本反复发生。'],['04','系统不统一','SYSTEM GAP','店铺后台、ERP、素材库、客服与数据看板互不相通，数据靠人工搬运，口径难统一。']]
const systems=['店铺后台','ERP / 订单库存','素材库','客服系统','数据看板']
const layers=[['L1','场景提效层','SCENARIO AGENTS',['详情页生成','客服答疑草稿','卖点提炼','数据日报']],['L2','知识中枢层','KNOWLEDGE HUB',['统一提示词库','品牌规范库','话术与案例库','版本与权限']],['L3','连接平台层','CONNECT PLATFORM',['统一入口','工作流编排','系统适配器','调用日志']],['L4','开放 API 层','OPEN API',['标准接口','鉴权与限流','Webhook 回调','文档与示例']]]
const phases=[['','调研诊断','DISCOVERY','驻场访谈运营、设计、客服岗位，梳理工作流与系统清单，确定三个优先场景。'],['','场景试点','PILOT','详情页与客服两个场景先行落地，建立首版提示词库，小范围试用并每周复盘。'],['','平台化推广','ROLLOUT','把试点沉淀为统一平台，接入店铺、素材库与客服系统，组织培训并扩大使用范围。'],['','API 开放与交付','HANDOVER','开放标准 API，补齐文档与权限，完成交接培训与运维手册，形成可持续迭代机制。']]
const results=[['详情页单品制作','约 3 小时','约 1.3 小时',43],['客服常见问题首答','约 6 分钟','约 2 分钟',33],['运营数据日报','约 60 分钟','约 10 分钟',17],['新人独立上手','约 3 周','约 1.5 周',50]]
const kpis=[['4 个','落地智能体场景'],['6 个','可复用智能体'],['300+','沉淀知识条目'],['5 套','对接业务系统']]
const reviews=[['做对了','先选高频、低风险场景试点，用真实使用数据说服业务；知识库从第一天就要求沉淀，而不是上线后补。'],['可改进','早期提示词版本管理不够严格，出现过多人改同一条提示词的冲突，后来补上了版本与权限。'],['下一步','把客服与投放数据回流到知识库，形成效果反馈闭环，并扩展到更多业务部门。']]
function PainCompare(){
  const left=[[60,50],[210,30],[80,170],[230,150],[140,260]],right=[[560,40],[720,20],[830,110],[600,270],[800,260]]
  return <svg className='cm-svg' viewBox='0 0 960 340' role='img' aria-label='现状与目标对比线框图'>
    <text x='40' y='24' className='cm-svg-tag'>BEFORE / 各自为战</text><text x='520' y='24' className='cm-svg-tag'>AFTER / 统一协同</text>
    <line x1='480' y1='20' x2='480' y2='320' className='cm-svg-dash'/>
    {left.map(([x,y],i)=><g key={i}><rect x={x} y={y+10} width='118' height='46' rx='8' className='cm-svg-box'/><text x={x+59} y={y+38} className='cm-svg-text'>{'个人 AI 工具 '+(i+1)}</text></g>)}
    <text x='240' y='318' className='cm-svg-note'>提示词与成果各存各的，人走即失</text>
    {right.map(([x,y],i)=><g key={i}><line x1={x+59} y1={y+23} x2='700' y2='170' className='cm-svg-line'/><rect x={x} y={y} width='118' height='46' rx='8' className='cm-svg-box'/><text x={x+59} y={y+28} className='cm-svg-text'>{['详情页','客服','日报','选品','投放'][i]+'智能体'}</text></g>)}
    <rect x='620' y='140' width='160' height='60' rx='10' className='cm-svg-hot'/><text x='700' y='176' className='cm-svg-hot-text'>协同平台</text>
    <text x='720' y='318' className='cm-svg-note'>统一入口 · 统一知识 · 统一接口</text>
  </svg>
}
function SystemMap(){
  return <svg className='cm-svg' viewBox='0 0 960 360' role='img' aria-label='电商部门系统关系线框图'>
    {systems.map((s,i)=>{const x=30+i*186;return <g key={s}><rect x={x} y='40' width='156' height='60' rx='8' className='cm-svg-box'/><text x={x+78} y='76' className='cm-svg-text'>{s}</text>{i<4&&<g><line x1={x+156} y1='70' x2={x+186} y2='70' className='cm-svg-dash'/><circle cx={x+171} cy='70' r='9' className='cm-svg-warn'/><text x={x+171} y='74' className='cm-svg-warn-text'>×</text></g>}<line x1={x+78} y1='100' x2={x+78} y2='214' className='cm-svg-line'/></g>})}
    <text x='30' y='24' className='cm-svg-tag'>现有系统 · × 为数据断点</text>
    <rect x='30' y='214' width='900' height='56' rx='10' className='cm-svg-hot'/><text x='480' y='248' className='cm-svg-hot-text'>AI 连接层 · 协同平台</text>
    <line x1='480' y1='270' x2='480' y2='304' className='cm-svg-line'/>
    <rect x='330' y='304' width='300' height='40' rx='8' className='cm-svg-box'/><text x='480' y='329' className='cm-svg-text'>开放 API · 对接茶花自有系统</text>
  </svg>
}
function PlatformWire(){
  const agents=['详情页生成','客服答疑','数据日报']
  return <svg className='cm-svg cm-svg-ui' viewBox='0 0 960 540' role='img' aria-label='协同平台界面线框图'>
    <rect x='10' y='10' width='940' height='520' rx='16' className='cm-svg-box'/>
    <circle cx='36' cy='34' r='5' className='cm-svg-line-fill'/><circle cx='54' cy='34' r='5' className='cm-svg-line-fill'/><circle cx='72' cy='34' r='5' className='cm-svg-line-fill'/>
    <line x1='10' y1='56' x2='950' y2='56' className='cm-svg-line'/>
    <line x1='200' y1='56' x2='200' y2='530' className='cm-svg-line'/>
    {['工作台','智能体','知识库','工作流','系统连接','API 管理'].map((t,i)=><g key={t}><rect x='28' y={80+i*46} width='148' height='34' rx='8' className={i===1?'cm-svg-hot':'cm-svg-ghost'}/><text x='102' y={102+i*46} className={i===1?'cm-svg-hot-text':'cm-svg-text'}>{t}</text></g>)}
    <rect x='224' y='72' width='480' height='36' rx='18' className='cm-svg-ghost'/><text x='464' y='95' className='cm-svg-note'>搜索智能体 / 知识 / 工作流</text>
    {agents.map((a,i)=><g key={a}><rect x={224+i*160} y='130' width='148' height='120' rx='10' className='cm-svg-box'/><rect x={240+i*160} y='146' width='32' height='32' rx='8' className='cm-svg-hot'/><text x={298+i*160} y='214' className='cm-svg-text'>{a}</text><line x1={240+i*160} y1='230' x2={348+i*160} y2='230' className='cm-svg-line'/></g>)}
    <rect x='224' y='276' width='480' height='234' rx='10' className='cm-svg-box'/><text x='244' y='304' className='cm-svg-tag'>知识库 · 提示词 / 品牌规范 / 话术</text>
    {[0,1,2,3,4].map(i=><g key={i}><line x1='244' y1={334+i*34} x2={640-i*30} y2={334+i*34} className='cm-svg-line'/><rect x='650' y={322+i*34} width='36' height='18' rx='9' className='cm-svg-ghost'/></g>)}
    <rect x='726' y='72' width='204' height='438' rx='10' className='cm-svg-box'/><text x='746' y='100' className='cm-svg-tag'>运行日志</text>
    {[0,1,2,3,4,5,6].map(i=><g key={i}><circle cx='752' cy={134+i*52} r='5' className={i<2?'cm-svg-hot-fill':'cm-svg-line-fill'}/><line x1='768' y1={134+i*52} x2={900-(i%3)*24} y2={134+i*52} className='cm-svg-line'/><line x1='768' y1={150+i*52} x2={860-(i%2)*30} y2={150+i*52} className='cm-svg-dash'/></g>)}
  </svg>
}
export default function CamelliaProjectPage({project,next,navigate,Header,Arrow}){
  const [active,setActive]=useState('background')
  useEffect(()=>{
    const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)setActive(e.target.id)}),{rootMargin:'-40% 0px -55% 0px'})
    nav.forEach(([id])=>{const el=document.getElementById(id);if(el)io.observe(el)})
    return()=>io.disconnect()
  },[])
  const head=(no,zh,en,copy)=><div className='cm-head'><div className='section-label'><span>{no}</span> {zh} / {en}</div><h2>{zh}<small>{en}</small></h2>{copy&&<p>{copy}</p>}</div>
  return <div className='detail-page cm-project'><Header navigate={navigate}/><main>
    <section className='cm-cover'><button className='back-link cm-back' onClick={()=>navigate('/',{restoreHomeScroll:true})}><span>←</span> 返回项目经历</button>
      <div className='cm-cover-copy'><p>PROJECT 04 / FDE SERVICE</p><h1>茶花<small>电商智能体协同平台</small></h1><h2>CAMELLIA AGENT HUB</h2><div className='cm-cover-meta'><span>AI 产品专家</span><span>需求调研 · 方案设计 · 平台交付</span></div></div>
      <div className='cm-cover-art' aria-hidden='true'><PainCompare/></div></section>
    <nav className='cm-subnav' aria-label='章节跳转'><div>{nav.map(([id,no,zh,en])=><button key={id} className={active===id?'is-active':''} onClick={()=>go(id)}><span>{no}</span>{zh}<small>{en}</small></button>)}</div></nav>
    <section className='cm-section section' id='background'>{head('01','项目背景','BACKGROUND','茶花是福建的家居日用品牌，线上覆盖多个主流电商平台。我们以 FDE 方式驻场电商部门，把重复的人工工作交给智能体，并用一个平台把分散的系统连起来。')}
      <div className='cm-facts'>{facts.map(([k,v])=><div key={k}><small>{k}</small><strong>{v}</strong></div>)}</div>
      <div className='cm-flow'><h3>电商部门日常工作流<small>DAILY WORKFLOW</small></h3><ol>{flow.map(([t,s],i)=><li key={t}><b>{String(i+1).padStart(2,'0')}</b><strong>{t}</strong><span>{s}</span><i>人工重复</i></li>)}</ol></div></section>
    <section className='cm-section section' id='pain'>{head('02','痛点诊断','PAIN POINTS','驻场访谈后，我们把问题归为四类，它们共同指向同一个根因：能力散落在个人手里，没有沉淀成组织资产。')}
      <div className='cm-pains'>{pains.map(([n,t,e,d])=><article key={n}><b>{n}</b><h3>{t}</h3><small>{e}</small><p>{d}</p></article>)}</div><figure className='cm-figure'><PainCompare/><figcaption>FIG.01 · 现状与目标对比示意</figcaption></figure></section>
    <section className='cm-section section' id='system'>{head('03','系统梳理','SYSTEM MAP','电商部门背后是五类业务系统。梳理后我们标出数据断点，并按「适合 AI 替换 / 保留人工」划分边界。')}
      <figure className='cm-figure'><SystemMap/><figcaption>FIG.02 · 系统关系与数据断点示意</figcaption></figure>
      <div className='cm-split'><div><h3>适合交给 AI</h3><ul><li>详情页文案与排版初稿</li><li>常见问题的客服答复草稿</li><li>卖点提炼与多平台适配</li><li>运营数据汇总与日报</li></ul></div><div><h3>保留人工把关</h3><ul><li>品牌调性与最终审稿</li><li>价格与促销策略决策</li><li>售后纠纷与特殊客诉</li><li>合规与资质类内容复核</li></ul></div></div></section>
    <section className='cm-section section' id='solution'>{head('04','解决方案','SOLUTION','方案分四层：场景先落地，知识成资产，平台做连接，API 留扩展。')}
      <div className='cm-layers'>{layers.map(([n,t,e,items])=><article key={n}><b>{n}</b><div><h3>{t}<small>{e}</small></h3><ul>{items.map(i=><li key={i}>{i}</li>)}</ul></div></article>)}</div>
      <figure className='cm-figure'><PlatformWire/><figcaption>FIG.03 · 协同平台界面线框示意</figcaption></figure></section>
    <section className='cm-section section' id='delivery'>{head('05','落地过程','DELIVERY','从调研到交接共四个阶段，每个阶段都有明确产出。')}
      <ol className='cm-phases'>{phases.map(([d,t,e,c],i)=><li key={t}><i>{String(i+1).padStart(2,'0')}</i><h3>{t}<small>{e}</small></h3><p>{c}</p></li>)}</ol></section>
    <section className='cm-section section' id='result'>{head('06','成果与复盘','RESULT','以下为试点与推广期间在部门内统计的典型场景均值，口径为单次任务耗时。')}
      <div className='cm-kpis'>{kpis.map(([v,l])=><div key={l}><strong>{v}</strong><span>{l}</span></div>)}</div>
      <div className='cm-bars'>{results.map(([t,a,b,w])=><div key={t}><h3>{t}</h3><div className='cm-bar'><span className='is-before' style={{width:'100%'}}>{a}</span></div><div className='cm-bar'><span className='is-after' style={{width:w+'%'}}>{b}</span></div></div>)}</div>
      <div className='cm-reviews'>{reviews.map(([t,d])=><article key={t}><h3>{t}</h3><p>{d}</p></article>)}</div></section>
    <section className='next-project cm-next'><p>下一个项目 / NEXT</p><button onClick={()=>navigate('/project/'+next.id)}>{next.title} <Arrow/></button></section>
  </main></div>
}
