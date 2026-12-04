export const ZONE='America/Sao_Paulo';
const fmt=new Intl.DateTimeFormat('en-CA',{timeZone:ZONE,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
export function localParts(ms){return Object.fromEntries(fmt.formatToParts(new Date(ms)).filter(p=>p.type!=='literal').map(p=>[p.type,p.value]));}
export function localDate(ms=Date.now()){const p=localParts(ms);return p.year+'-'+p.month+'-'+p.day;}
export function localInstant(day,minute){const [y,m,d]=day.split('-').map(Number);const target=Date.UTC(y,m-1,d,0,minute);let t=target;for(let i=0;i<3;i++){const p=localParts(t);t+=target-Date.UTC(+p.year,+p.month-1,+p.day,+p.hour,+p.minute);}return t;}
export function dayAdd(day,n){const d=new Date(day+'T00:00:00Z');d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10);}
export function validDay(day){return typeof day==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(day)&&Number.isFinite(Date.parse(day+'T00:00:00Z'))&&new Date(day+'T00:00:00Z').toISOString().slice(0,10)===day;}
export function overlap(a,b,c,d){return a<d&&b>c;}
export const sum=(items,key)=>items.reduce((n,x)=>n+Number(x[key]||0),0);
export function totals(services){return {price:sum(services,'price'),duration:sum(services,'duration'),buffer:sum(services,'buffer')};}
export function candidates({day,step,duration,buffer,business,personal,busy,now,lead}){const result=[];for(let min=0;min<1440;min+=step){const finish=min+duration+buffer;if(!business.some(x=>min>=x.start_min&&finish<=x.end_min)||!personal.some(x=>min>=x.start_min&&finish<=x.end_min))continue;const start=localInstant(day,min),end=start+(duration+buffer)*60000;if(start<now+lead*60000||busy.some(x=>overlap(start,end,x.start_at,x.end_at)))continue;result.push(start);}return result;}
export const transitions={confirmed:['in_service','cancelled','no_show'],in_service:['completed','cancelled'],completed:[],cancelled:[],no_show:[]};
