import {useQuery} from '@tanstack/react-query';import type {PublicData} from './types';
export class ApiError extends Error{constructor(message:string,public status:number){super(message);}}
export async function api<T>(path:string,body?:unknown,token?:string):Promise<T>{const headers:Record<string,string>={};if(body!==undefined)headers['Content-Type']='application/json';if(token)headers['X-Booking-Token']=token;const res=await fetch('/api/'+path,{method:body===undefined?'GET':'POST',headers,credentials:'same-origin',body:body===undefined?undefined:JSON.stringify(body)});let data;try{data=await res.json();}catch{throw new ApiError('Não foi possível conectar ao servidor.',res.status);}if(!res.ok)throw new ApiError(data.error||'Não foi possível concluir.',res.status);return data as T;}
export const usePublic=()=>useQuery({queryKey:['public'],queryFn:()=>api<PublicData>('public'),staleTime:15000});
export const money=(cents=0)=>new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'}).format(cents/100);
export const time=(ms:number)=>new Intl.DateTimeFormat('pt-BR',{timeZone:'America/Sao_Paulo',hour:'2-digit',minute:'2-digit'}).format(ms);
export const date=(ms:number)=>new Intl.DateTimeFormat('pt-BR',{timeZone:'America/Sao_Paulo',dateStyle:'long'}).format(ms);
export function localDay(ms=Date.now()){const p=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Sao_Paulo',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date(ms));return ['year','month','day'].map(k=>p.find(x=>x.type===k)?.value).join('-');}
export const today=()=>localDay();
export function addDay(d:string,n:number){const dt=new Date(d+'T12:00:00Z');dt.setUTCDate(dt.getUTCDate()+n);return dt.toISOString().slice(0,10);}
export const localInput=(v:string)=>Date.parse(v+':00-03:00');
export const errorText=(e:unknown)=>e instanceof Error?e.message:'Não foi possível concluir.';
export const statusText:Record<string,string>={confirmed:'Confirmado',in_service:'Em atendimento',completed:'Concluído',cancelled:'Cancelado',no_show:'Não compareceu'};
export const maps=(address:string)=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(address);
