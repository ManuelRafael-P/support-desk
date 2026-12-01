import { Component } from '@angular/core';
type Status='Abierto'|'En curso'|'Resuelto';
type Priority='Baja'|'Media'|'Alta';
interface Ticket {id:number;title:string;description:string;requester:string;assignee:string;priority:Priority;status:Status;created:string;updated:string;notes:{text:string,date:string}[];}
const start:Ticket[]=[
[101,'No puedo acceder al portal','El usuario informa un error al ingresar al portal.','Lucía Vega','Ana','Alta','Abierto'],
[102,'Actualizar datos de facturación','Se requiere cambiar la dirección de facturación de una cuenta.','Daniel Soto','Sin asignar','Media','Abierto'],
[103,'Consulta de reporte mensual','El equipo solicita los detalles de la exportación de reportes.','María León','Luis','Baja','Abierto'],
[104,'Notificaciones duplicadas','Se reciben dos notificaciones al confirmar pedidos.','Sofía Ramos','Ana','Alta','En curso'],
[105,'Revisar permisos de carpeta','El usuario solicita permiso para la carpeta de demostración.','Mateo Díaz','Luis','Media','En curso'],
[106,'Cambiar preferencias de idioma','Solicitud de actualización de preferencias.','Camila Torres','Luis','Baja','Resuelto']
].map((r,i)=>({id:r[0] as number,title:r[1] as string,description:r[2] as string,requester:r[3] as string,assignee:r[4] as string,priority:r[5] as Priority,status:r[6] as Status,created:new Date(Date.now()-i*3600000*7).toISOString(),updated:new Date(Date.now()-i*3600000).toISOString(),notes:[]}));
@Component({selector:'app-root',templateUrl:'./app.component.html'})
export class AppComponent{
 statuses:Status[]=['Abierto','En curso','Resuelto'];priorities:Priority[]=['Baja','Media','Alta'];assignees=['Sin asignar','Ana','Luis','Carla'];
 tickets=this.load();query='';priority='Todas';assignee='Todos';view:'board'|'list'='board';message='';error='';form?:Ticket;detail?:Ticket;note='';dragId?:number;
 get openCount(){return this.tickets.filter(t=>t.status==='Abierto').length;}
 get inProgress(){return this.tickets.filter(t=>t.status==='En curso').length;}
 get resolved(){return this.tickets.filter(t=>t.status==='Resuelto').length;}
 get high(){return this.tickets.filter(t=>t.priority==='Alta'&&t.status!=='Resuelto').length;}
 get filtered(){const q=this.query.trim().toLowerCase();return this.tickets.filter(t=>(!q||[t.title,t.requester,t.description,String(t.id)].some(x=>x.toLowerCase().includes(q)))&&(this.priority==='Todas'||t.priority===this.priority)&&(this.assignee==='Todos'||t.assignee===this.assignee)).slice().sort((a,b)=>b.updated.localeCompare(a.updated));}
 column(status:Status){return this.filtered.filter(t=>t.status===status);}
 load():Ticket[]{try{const raw=localStorage.getItem('support.tickets');return raw?JSON.parse(raw):start.map(t=>({...t,notes:[]}));}catch{return start.map(t=>({...t,notes:[]}));}}
 persist(){try{localStorage.setItem('support.tickets',JSON.stringify(this.tickets));}catch{this.message='Guardado en esta sesión: almacenamiento no disponible.';}}
 open(t?:Ticket){this.detail=undefined;this.error='';this.form=t?{...t,notes:[...t.notes]}:{id:0,title:'',description:'',requester:'',assignee:'Sin asignar',priority:'Media',status:'Abierto',created:new Date().toISOString(),updated:new Date().toISOString(),notes:[]};}
 save(){const t=this.form;if(!t)return;t.title=t.title.trim();t.requester=t.requester.trim();t.description=t.description.trim();if(!t.title||!t.requester||!t.description){this.error='Completa el asunto, solicitante y descripción.';return;}t.updated=new Date().toISOString();if(t.id){this.tickets=this.tickets.map(x=>x.id===t.id?{...t}:x);}else{t.id=Math.max(100,...this.tickets.map(x=>x.id))+1;this.tickets=[{...t},...this.tickets];}this.form=undefined;this.message='Ticket guardado';this.persist();}
 show(t:Ticket){this.form=undefined;this.detail=t;this.note='';}
 move(t:Ticket,status:Status){if(t.status===status)return;const next={...t,status,updated:new Date().toISOString(),notes:[...t.notes,{text:'Estado cambiado a '+status,date:new Date().toISOString()}]};this.tickets=this.tickets.map(x=>x.id===t.id?next:x);if(this.detail?.id===t.id)this.detail=next;this.message='Estado actualizado';this.persist();}
 drop(e:DragEvent,status:Status){e.preventDefault();const t=this.tickets.find(x=>x.id===this.dragId);if(t)this.move(t,status);this.dragId=undefined;}
 addNote(){const t=this.detail;if(!t||!this.note.trim())return;const next={...t,updated:new Date().toISOString(),notes:[...t.notes,{text:this.note.trim(),date:new Date().toISOString()}]};this.tickets=this.tickets.map(x=>x.id===t.id?next:x);this.detail=next;this.note='';this.persist();}
 close(){this.form=undefined;this.detail=undefined;this.error='';}
}
