import {useEffect,useState} from 'react'
const nav=[['background','01','项目背景','BACKGROUND'],['architecture','02','架构总览','ARCHITECTURE'],['flow','03','协作流程','A2A FLOW'],['skill','04','Skill 机制','SKILL'],['memory','05','长期记忆','MEMORY'],['interface','06','界面设计','INTERFACE'],['result','07','设计复盘','REVIEW']]
const go=id=>document.getElementById(id)?.scrollIntoView({behavior:'smooth',block:'start'})
const goals=[['01','生产端 Agent 化','把文案、图片、视频的电商生产，从逐个工具操作改为一句话下需求，由 Agent 自主规划与执行。'],['02','对话即入口','用户的主要接触面收敛到画布右侧的对话框，复杂能力藏在背后，由 Agent 统一调度。'],['03','能力可生长','Skill 既能复用，也能按需求自动生成，平台能力随使用不断增长，而不是靠人工逐个上线。'],['04','经验可沉淀','长期记忆保存品牌规范与个人偏好，同一品牌再次生产时，不必从头交代。']]
const layers=[['L1','交互层','INTERACTION',['无限画布','右侧对话框','结果与版本']],['L2','主控层','ORCHESTRATION',['Main Agent','文案 / 图片 / 视频 / 审核 Agent','Agent-to-Agent 通道']],['L3','能力层','CAPABILITY',['Skill 库','Skill 自生成','生产工具']],['L4','记忆层','MEMORY',['用户偏好','品牌规范','历史成果','Skill 使用记录']]]
const steps=[['01','下达需求','USER BRIEF','用户在对话框描述需求并上传参考图。以 EOSA 品牌全案为例：要求规划、出图、统一 1920×1080。'],['02','检查素材','INSPECT','Main Agent 先读取参考素材与记忆中的品牌规范，识别缺失信息并澄清。'],['03','规划方案','PLAN','拆解为品牌核心、视觉体系、应用场景等部分，输出可直接交给生图执行的策划。'],['04','委派执行','DELEGATE','按任务派给图片、文案等子 Agent，必要时调用已有 Skill，或临时生成新 Skill。'],['05','落入画布','DELIVER','结果批量回写到画布，审核 Agent 校验一致性，用户可编辑后重发。']]
const useSkill=['按意图匹配已有 Skill','读取 Skill 的参数与提示词模板','编排所需生产工具并执行','把使用结果写回使用记录']
const genSkill=['解析需求与目标，判断现有 Skill 是否覆盖','编排工具、提示词与输出规范','小样试跑并校验输出质量','用户确认后入库，进入可复用 Skill 库']
const memory=[['用户偏好','风格 · 常用参数 · 习惯'],['品牌规范','色彩 · 字体 · 语气'],['历史成果','案例 · 版本 · 评价'],['Skill 使用记录','成功率 · 修正反馈']]
const notes=[['1','无限画布','素材总览、框选与对比，生成结果直接落入画布。'],['2','Agent 对话框','主要入口。支持 @ 提及 Agent、上传参考、编辑后重发。'],['3','创作工具栏','选择、框选、画笔与生成工具，与对话并行使用。'],['4','输入区','一句话下需求，可附带素材，并显示积分消耗。']]
const kpis=[['4 个','协作子 Agent'],['3 类','生产工具：文案 / 图片 / 视频'],['4 步','Skill 自生成闭环'],['4 类','长期记忆']]
const reviews=[['取舍一 · 对话优先','不做复杂的参数面板，让用户用自然语言表达需求，把专业判断交给 Agent，界面保持克制。'],['取舍二 · 先确认再入库','自生成的 Skill 必须试跑并经用户确认，避免低质量能力污染共用的 Skill 库。'],['下一步','把审核与反馈数据回流到记忆层，让 Skill 能按效果自我迭代，并开放给更多生产场景。']]
export default function DeepAgentProjectPage({project,next,navigate,Header,Arrow}){
  const [active,setActive]=useState('background')
  useEffect(()=>{
    const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)setActive(e.target.id)}),{rootMargin:'-40% 0px -55% 0px'})
    nav.forEach(([id])=>{const el=document.getElementById(id);if(el)io.observe(el)})
    return()=>io.disconnect()
  },[])
  const head=(no,zh,en,copy)=><div className='cm-head'><div className='section-label'><span>{no}</span> {zh} / {en}</div><h2>{zh}<small>{en}</small></h2>{copy&&<p>{copy}</p>}</div>
  return <div className='detail-page cm-project da-project'><Header navigate={navigate}/><main>
    <section className='da-cover'><button className='back-link cm-back' onClick={()=>navigate('/',{restoreHomeScroll:true})}><span>←</span> 返回项目经历</button>
      <div className='cm-cover-copy'><p>PROJECT 05 / AGENT ARCHITECTURE</p><h1>DeepAgent<small>挖物智能体设计</small></h1><h2>WOOWU DEEPAGENT</h2><div className='cm-cover-meta'><span>整体设计 · 架构设计</span><span>Agent to Agent</span><span>Skill 自生成</span><span>长期记忆</span></div></div>
      <figure className='da-shot'><img src='/projects/woowu-deepagent/ui-canvas.png' alt='挖物 Agent 画布与对话框界面'/></figure></section>
    <nav className='cm-subnav' aria-label='章节跳转'><div>{nav.map(([id,no,zh,en])=><button key={id} className={active===id?'is-active':''} onClick={()=>go(id)}><span>{no}</span>{zh}<small>{en}</small></button>)}</div></nav>
    <section className='cm-section section' id='background'>{head('01','项目背景','BACKGROUND','挖物是面向电商生产端的 AI 平台。我主要参与 DeepAgent 的整体设计，包括架构层面的分层、协作与记忆机制。')}
      <div className='cm-pains'>{goals.map(([n,t,d])=><article key={n}><b>{n}</b><h3>{t}</h3><p>{d}</p></article>)}</div></section>
    <section className='cm-section section' id='architecture'>{head('02','架构总览','ARCHITECTURE','四层结构：交互层收需求，主控层做调度，能力层出结果，记忆层负责沉淀。外部模型与存储由平台统一接入。')}
      <figure className='cm-figure da-arch'><img src='/projects/woowu-deepagent/architecture.svg' alt='挖物 DeepAgent 系统架构图'/><figcaption>FIG.01 · WOOWU DEEPAGENT 架构示意</figcaption></figure>
      <div className='cm-layers'>{layers.map(([n,t,e,items])=><article key={n}><b>{n}</b><div><h3>{t}<small>{e}</small></h3><ul>{items.map(i=><li key={i}>{i}</li>)}</ul></div></article>)}</div></section>
    <section className='cm-section section' id='flow'>{head('03','协作流程','A2A FLOW','以一次 EOSA 品牌全案为例，展示 Agent 如何从一句话需求走到画布成品。')}
      <ol className='da-flow'>{steps.map(([n,t,e,d])=><li key={n}><b>{n}</b><h3>{t}</h3><small>{e}</small><p>{d}</p></li>)}</ol></section>
    <section className='cm-section section' id='skill'>{head('04','Skill 机制','SKILL','Skill 是 Agent 的可复用能力单元。能复用就调用，缺能力就现场生成，并经确认后沉淀。')}
      <div className='da-skill'><div><span>PATH A</span><h3>调用已有 Skill</h3><ol>{useSkill.map(i=><li key={i}>{i}</li>)}</ol></div><div className='is-hot'><span>PATH B</span><h3>按需求生成新 Skill</h3><ol>{genSkill.map(i=><li key={i}>{i}</li>)}</ol></div></div></section>
    <section className='cm-section section' id='memory'>{head('05','长期记忆','MEMORY','记忆层让 Agent 记得每个品牌、每位用户和每次成败，下一次从已知开始。')}
      <div className='da-loop'><span>读取记忆</span><i>→</i><span>规划与执行</span><i>→</i><span>用户反馈</span><i>→</i><span>写回记忆</span></div>
      <div className='cm-reviews da-mem'>{memory.map(([t,d])=><article key={t}><h3>{t}</h3><p>{d}</p></article>)}</div></section>
    <section className='cm-section section' id='interface'>{head('06','界面设计','INTERFACE','用户主要接触面在画布右侧的对话框。画布负责看，对话负责说，两者始终并排。')}
      <figure className='cm-figure da-ui'><div className='da-ui-frame'><img src='/projects/woowu-deepagent/ui-canvas.png' alt='挖物 Agent 界面标注'/><i className='da-hotspot' style={{left:'18%',top:'30%'}}>1</i><i className='da-hotspot' style={{left:'78%',top:'22%'}}>2</i><i className='da-hotspot' style={{left:'28%',top:'86%'}}>3</i><i className='da-hotspot' style={{left:'80%',top:'90%'}}>4</i></div><figcaption>FIG.02 · 画布与 Agent 对话框</figcaption></figure>
      <div className='cm-pains da-notes'>{notes.map(([n,t,d])=><article key={n}><b>{n}</b><h3>{t}</h3><p>{d}</p></article>)}</div></section>
    <section className='cm-section section' id='result'>{head('07','设计复盘','REVIEW','记录这套架构的设计取舍与后续方向。')}
      <div className='cm-kpis'>{kpis.map(([v,l])=><div key={l}><strong>{v}</strong><span>{l}</span></div>)}</div>
      <div className='cm-reviews'>{reviews.map(([t,d])=><article key={t}><h3>{t}</h3><p>{d}</p></article>)}</div></section>
    <section className='next-project cm-next'><p>下一个项目 / NEXT</p><button onClick={()=>navigate('/project/'+next.id)}>{next.title} <Arrow/></button></section>
  </main></div>
}
