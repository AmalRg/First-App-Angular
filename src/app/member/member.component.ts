import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Member } from 'src/Models/Member';
import { MemberService } from 'src/Services/member.service';
import { ConfirmComponent } from '../confirm/confirm.component';

@Component({
  selector: 'app-member',
  templateUrl: './member.component.html',
  styleUrls: ['./member.component.css']
})
export class MemberComponent implements OnInit {
  constructor(private MS: MemberService, private dialog:MatDialog) {}

  // declarer le tableau
  dataSource : Member[] = []

  displayedColumns: string[] = ['id', 'cin', 'name', 'type', 'createdDate', 'action'];

  ngOnInit() {
    this.MS.GetAllMembers().subscribe((a)=>{this.dataSource = a})
      // ((var contient le tab de member)=>{action faite apres recevoir la var})
  }

  delete(id: string) {
    // 1 lancer la boite 
    let dialogRef = this.dialog.open(ConfirmComponent, {
      height: '400px',
      width: '600px',
    });

    // 2 attendre le clic de user
    dialogRef.afterClosed().subscribe((res) => {
      if(res) {
        this.MS.deleteMember(id).subscribe(() => {
          this.MS.GetAllMembers().subscribe((a) => {this.dataSource = a});  // contenu actualisé de la base/ action apres la requp des données
        });

      }
    })

    // 3 if(click = confirm)


    
  }


}
