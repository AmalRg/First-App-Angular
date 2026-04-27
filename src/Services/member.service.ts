import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Member } from 'src/Models/Member';

@Injectable({ // decorateur qui indique que le service peut etre injecté sur la route du projet
  providedIn: 'root'
})
export class MemberService {
                    // variable :  type
  constructor(private httpClient: HttpClient) {}
  // envoyer une requette en mode GET vers le back
  GetAllMembers(): Observable<Member[]> {   // observable est optionnel
    return this.httpClient.get<Member[]>('http://localhost:3000/member')
  }

  AddMember(m:Member) : Observable<void> {  // void n'affiche pas just on prend le status de done on not
    return this.httpClient.post<void>('http://localhost:3000/member', m)
  }

  deleteMember(id: string): Observable<void> {
    return this.httpClient.delete<void>(`http://localhost:3000/member/${id}`)
  }

  getMemberbyID(id:string):Observable<Member> {
    return this.httpClient.get<Member>(`http://localhost:3000/member/${id}`)
  }

  updateMember(id: string, m: Member): Observable<void> {
    return this.httpClient.put<void>(`http://localhost:3000/member/${id}`, m);
  }

  // assign(selectedValue:string, IDEvent:string) {
  //   tab_Evt: Evt[] = []
  //   this.tab_Evt = this.httpClient.get<Member>(`http://localhost:3000/member/${selectedValue}`).tab_event
  //   tab_Evt.push(IDEvent)
  //   return this.httpClient.patch<void>(`http://localhost:3000/member/${selectedValue}`, tab_Event:tab_Evt)

  // }

  // assign(selectedValue: string, IDEvent: any) {
  // // 1. On récupère le membre par son ID
  // this.httpClient.get<Member>(`http://localhost:3000/member/${selectedValue}`).subscribe((m) => {
  //   // 2. On récupère son tableau d'événements (ou on en crée un vide s'il n'existe pas)
  //   const tab_Evt = m.tab_event || [];
    
  //   // 3. On ajoute le nouvel événement
  //   tab_Evt.push(IDEvent);
    
  //   // 4. On met à jour le membre avec le nouveau tableau
  //   this.httpClient.patch(`http://localhost:3000/member/${selectedValue}`, { tab_event: tab_Evt }).subscribe();
  // });
}

