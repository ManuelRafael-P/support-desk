import { AppComponent } from './app.component';
describe('Support Desk',()=>{
 beforeEach(()=>localStorage.removeItem('support.tickets'));
 afterEach(()=>localStorage.removeItem('support.tickets'));
 it('filters tickets by priority',()=>{const a=new AppComponent();a.priority='Alta';expect(a.filtered.length).toBe(2);});
 it('creates a ticket, changes status and persists activity',()=>{const a=new AppComponent();a.open();Object.assign(a.form!,{title:'Demo',requester:'Test',description:'Demo description'});a.save();const t=a.tickets[0];expect(t.status).toBe('Abierto');a.move(t,'Resuelto');expect(a.tickets[0].status).toBe('Resuelto');expect(a.tickets[0].notes.length).toBe(1);expect(new AppComponent().tickets[0].status).toBe('Resuelto');});
 it('adds a trimmed note',()=>{const a=new AppComponent();a.show(a.tickets[0]);a.note='  Revisado  ';a.addNote();expect(a.detail!.notes[0].text).toBe('Revisado');});
});
