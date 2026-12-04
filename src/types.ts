export interface Service{id:string;name:string;description:string;category:string;price:number;duration:number;buffer:number;sort_order?:number;active?:number;commission_fixed?:number|null}
export interface Professional{id:string;name:string;photo:string;description:string;specialties:string;active?:number;commission_bps?:number}
export interface Hours{id:string;weekday:number;start_min:number;end_min:number;professional_id?:string}
export interface Gallery{id:string;url:string;alt:string;sort_order:number}
export interface PublicData{settings:Record<string,string>;services:Service[];professionals:Professional[];skills:{professional_id:string;service_id:string}[];hours:Hours[];gallery:Gallery[];reviews:{name:string;body:string;rating:number}[];demo:boolean}
export interface Slot{start_at:number;professional_id:string}
export interface Reservation{id:string;public_code:string;customer:string;professional:string;start_at:number;end_at:number;price:number;status:string;services:{name:string;price:number;duration:number}[];token?:string}
export interface Appointment{id:string;public_code:string;customer:string;phone?:string;professional:string;professional_id:string;services:string;start_at:number;end_at:number;price:number;paid:number;status:string;notes:string}
export interface Payment{id:string;appointment_id:string;customer:string;amount:number;method:string;created_at:number}
export interface Expense{id:string;description:string;category:string;amount:number;date:string;paid:number}
export interface Commission{appointment_id:string;professional_id:string;professional?:string;amount:number;paid_at:number|null}
export interface Customer{id:string;name:string;phone:string;notes:string;visits:number;total_paid:number}
export interface Block{id:string;professional_id:string|null;start_at:number;end_at:number;reason:string}
export interface Config extends PublicData{allServices:Service[];allProfessionals:Professional[];professionalHours:Hours[];blocks:Block[];customers:Customer[];audit:{action:string;entity:string;created_at:number}[]}
export interface Dashboard{appointments:Appointment[];payments?:Payment[];expenses?:Expense[];commissions:Commission[];metrics?:{received:number;spent:number;cash:number;scheduled:number;billed:number;pending:number;ticket:number;commission:number}}
export interface User{id:string;email:string;role:'admin'|'professional';professional_id:string|null}
