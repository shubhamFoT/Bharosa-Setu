import {useEffect} from 'react'
import {ArrowLeft,ArrowRight,RotateCcw,X} from 'lucide-react'
import {answer,begin,finish,go,invite,patch,reset,respond,seed,set,useApp,useStore} from './store'
const steps=[
 ['','intro','Aarav earns ₹30,000. How can he start cover, keep paying and prepare his parents?'],
 ['runway','salary','His employer invites him to explore privately.'],
 ['runway','calc','₹60,000 ÷ ₹15,000 gives four months without a salary.'],
 ['cover','budget','Compare three illustrations against ₹800 a month.'],
 ['start','callback','Simulate consent for one adviser call. A lead is separate from issuance.'],
 ['track','gap','Time jump to existing cover. Salary arrives five days after ₹600 is due.'],
 ['track','gap','Simulate a reminder for 14 Dec and ask for help. The date stays fixed.'],
 ['passport','invite','Family learning starts at 65. Invite Papa in Hindi with policy and folder access only.'],
 ['family','accept','Switch roles. As Papa, choose whether to accept this sample invitation.'],
 ['family','', 'Papa sees the policy in Hindi. Salary and savings stay private.'],
 ['family-practice','task','Use a separate fictional case. This guided run is assisted.'],
 ['family-practice','task','Papa chooses क्लेम in the service menu.'],
 ['family-practice','task','75 points. Try बैंक विवरण, the wrong document.'],
 ['family-practice','task','No points for errors. Setu Assist explains the difference. Choose मृत्यु प्रमाण पत्र.'],
 ['family-practice','task','85 points. Review the sample checklist. Real cases vary.'],
 ['family-practice','task','Both tasks complete. This practice stays outside the trial.'],
 ['','learning','Aarav sees 85. No scores for leads, reminders or invitations.'],
 ['pilot','pilot','Separate funnels. Test a +10 percentage point lift among 200 existing pairs.']
]
export function jump(n:number){
 const state=useStore.getState()
 if(n<0||n>=steps.length){set({accounts:state.accounts.map((a,i)=>i===0&&state.backup?state.backup:a),backup:null,tour:-1,hi:false});go('');return}
 set({backup:state.backup??state.accounts[0],accounts:state.accounts.map((a,i)=>i?a:seed(0)),index:0,tour:n,hi:n>=8&&n<=15})
 if(n>=2)patch({started:true})
 if(n>=4)patch({compared:true})
 if(n>=5)patch({callback:'English · 10–12 IST'},'Adviser consent simulated')
 if(n>=7)patch({reminder:true,support:true},'Reminder & support simulated')
 if(n>=8)invite()
 if(n>=9)respond('accepted')
 if(n>=10)begin()
 if(n>=11)patch({step:2})
 if(n>=12)answer(1)
 if(n>=13)answer(0)
 if(n>=14)answer(1)
 if(n>=15){finish();patch({helped:[2,3]})}
 go(steps[n][0])
}
export function Tour({page}:{page:string}){
 const {tour,a}=useApp()
 const blocked=tour===8&&a.invite?.status!=='accepted'
 useEffect(()=>{
 if(tour<0)return
 const key=(e:KeyboardEvent)=>{
 if(['INPUT','SELECT','TEXTAREA'].includes((e.target as HTMLElement)?.tagName))return
 if(e.key==='Escape')jump(-1)
 if(e.key==='ArrowRight'&&!blocked)jump(tour+1)
 if(e.key==='ArrowLeft'&&tour)jump(tour-1)
 }
 window.addEventListener('keydown',key)
 const el=document.getElementById(steps[tour][1])??document.querySelector('main')
 el?.classList.add('highlight')
 el?.scrollIntoView({block:'center'})
 return ()=>{el?.classList.remove('highlight');window.removeEventListener('keydown',key)}
 },[tour,page,blocked])
 if(tour<0)return null
 return <aside className="guide"><div><b>Guided Demo · {tour+1} / {steps.length}</b> {steps[tour][2]}</div><div className="buttons">
 <button title="Restart demo" aria-label="Restart demo" onClick={()=>jump(0)}><RotateCcw size={17}/></button><button onClick={()=>{if(confirm('Reset all demo data?')){reset();go('')}}}>Reset Demo</button><button disabled={!tour} onClick={()=>jump(tour-1)}><ArrowLeft size={16}/> Previous</button><button className="pink" disabled={blocked} onClick={()=>jump(tour+1)}>{tour===steps.length-1?'Finish':'Next'} <ArrowRight size={16}/></button><button aria-label="Skip demo" title="Skip demo" onClick={()=>jump(-1)}><X size={18}/></button></div></aside>
}
