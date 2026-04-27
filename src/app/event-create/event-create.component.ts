import { Component, Inject } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { EventService } from 'src/Services/event.service';

@Component({
  selector: 'app-event-create',
  templateUrl: './event-create.component.html',
  styleUrls: ['./event-create.component.css']
})
export class EventCreateComponent {
  // forcage de type (comp => boite)
  constructor(private dialogRef:MatDialogRef<EventCreateComponent>, @Inject(MAT_DIALOG_DATA) data:any, private ES:EventService) {
    if(data) {
      console.log(data);  // je suis dans edit
      this.ES.getEventByID(data).subscribe((E) => {
        this.form = new FormGroup({
          titre:new FormControl(E.titre),
          dateDebut:new FormControl(E.dateDebut),
          dateFin:new FormControl(E.dateFin),
          lieu:new FormControl(E.lieu)
        })
      })
    }
    else {
      this.form = new FormGroup({
        titre:new FormControl(null),
        dateDebut:new FormControl(null),
        dateFin:new FormControl(null),
        lieu:new FormControl(null)
      })
    }
  }

  // declaration de form
  form!:FormGroup;

  // // init de form
  // ngOnInit() {
    
  // }
  // save()
  save() {
    this.dialogRef.close(this.form.value);
  }
  // close()
  close() {
    this.dialogRef.close();
  }
}
