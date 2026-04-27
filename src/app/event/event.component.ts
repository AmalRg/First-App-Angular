import { Component, ViewChild, OnInit } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { EventService } from 'src/Services/event.service';
import { EventCreateComponent } from '../event-create/event-create.component';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { Evt } from 'src/Models/Event';
import { ListMemberComponent } from '../list-member/list-member.component';

@Component({
  selector: 'app-event',
  templateUrl: './event.component.html',
  styleUrls: ['./event.component.css']
})
export class EventComponent implements OnInit {
  displayedColumns: string[] = ['id', 'titre', 'dateDebut', 'dateFin', 'lieu', 'action'];
  //dataSource:Event[] = []
  dataSource: MatTableDataSource<Evt> = new MatTableDataSource();
  
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(private ES: EventService, private dialog: MatDialog) {}

  ngOnInit() {
    this.fetch()
  }

  applyFilter(event: any) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  fetch() {
    this.ES.getAllEvents().subscribe((res: Evt[]) => {
      this.dataSource.data = res;
      this.dataSource.paginator = this.paginator;
      this.dataSource.sort = this.sort;
      console.log(this.dataSource)
    })
  }
  
  // modale de save close
  open() {
    let x = this.dialog.open(EventCreateComponent);
    x.afterClosed().subscribe((data => {
      if(data)
      this.ES.addEvent(data).subscribe(() => {
        this.fetch(); // pour recuperer les donnees de la base 
      })
    }))
  }

  openEdit(id: string) {
    // lancer la boite / et envoie de l'id
    const dialogConfig = new MatDialogConfig();
    dialogConfig.data = id;
    let x = this.dialog.open(EventCreateComponent, dialogConfig)  // envoie de l'id
    
    x.afterClosed().subscribe((res: Evt) => {
      if(res) {
        this.ES.update(res, id).subscribe(()=> {
          this.fetch()
        })
      }
    })
  }

  deleteEvent(id: string): void {
    if (confirm('Voulez-vous vraiment supprimer cet événement ?')) {
      this.ES.delete(id).subscribe(() => {
        this.fetch(); // Rafraîchir la liste après suppression
      });
    }
  }

  // Fonction pour voir les détails (Visibility)
  viewEvent(id: string): void {
    // Option 1 : Ouvrir la même modale en lecture seule
    const dialogConfig = new MatDialogConfig();
    dialogConfig.data = id;
    // Vous pouvez ajouter une propriété supplémentaire pour dire à la modale d'être en mode "view"
    // dialogConfig.data = { id: id, mode: 'view' }; 
  
    this.dialog.open(EventCreateComponent, dialogConfig);
  
    /* 
      Option 2 : Si vous aviez un composant de détails spécifique :
      this.dialog.open(EventDetailsComponent, { data: id });
    */
  }

  openAssignment(id:string) {
    const dialogR = new MatDialogConfig();
    dialogR.data = id
    let d = this.dialog.open(ListMemberComponent, dialogR)
  }
}