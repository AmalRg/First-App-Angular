import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Member } from 'src/Models/Member';
import { MemberService } from 'src/Services/member.service';

@Component({
  selector: 'app-list-member',
  templateUrl: './list-member.component.html',
  styleUrls: ['./list-member.component.css']
})
export class ListMemberComponent {
  tabM:Member[] = []
  selectedValue: string = "";
  IDEvent:string =""
  constructor(private dialogRef :MatDialogRef<ListMemberComponent>, @Inject(MAT_DIALOG_DATA) data:any, private MS:MemberService) {
    this.MS.GetAllMembers().subscribe((response) => {
      this.tabM = response
    })
    this.IDEvent = data
  }

  // assign(selectedValue:string) {
  //   // assign dans service
  //   this.MS.assign(selectedValue, this.IDEvent).subscribe(() => this.dialogRef.close())

  // }

}