// import { Component, OnInit } from '@angular/core';
// import { FormControl, FormGroup, Validators } from '@angular/forms';
// import { ActivatedRoute, Router } from '@angular/router';
// import { MemberService } from 'src/Services/member.service';

// @Component({
//   selector: 'app-member-form',
//   templateUrl: './member-form.component.html',
//   styleUrls: ['./member-form.component.css']
// })
// export class MemberFormComponent implements OnInit {
//   // declaration de form
  
//   constructor(private Ms: MemberService, private router:Router, private activatedRoute:ActivatedRoute) {}
//   form! : FormGroup  // ! intialise par null selon le type de variable
//   idcourant!:string

//   // initialiser form
//   ngOnInit() {  // se lance avant le constructeur
//     // chercher id dans la route active
//     this.activatedRoute.snapshot.params['id'];
//     if(this.idcourant) {
//       this.Ms.getMemberbyID(this.idcourant).subscribe((m)=>{
//    this.form=new FormGroup({
//     cin: new FormControl(m.cin,Validators.required ),
//     name:new FormControl(m.name,Validators.required),
//     type:new FormControl(m.type,Validators.required), 
//         })
//       })
//     }
//     else {
//       // this.form = new FormGroup({
//       //   cin: new FormControl(null, Validators.required),  // validators.required : * champs obligatoire
//       //   name: new FormControl(null, Validators.required),
//       //   type: new FormControl(null, Validators.required),
//       //   createdDate: new FormControl(null, Validators.required) 
//       // })
//     }
//     this.form=new FormGroup({
//     cin: new FormControl(null,Validators.required ),
//     name:new FormControl(null,Validators.required),
//     type:new FormControl(null,Validators.required),

//     createdDate:new FormControl(null,Validators.required),

    

  

//   })
// }

//     // if id existe => je suis dans edit

//     // sinon je suis dans create

//   // sub() pour recuperer les données
//   sub() {
//     // si creation => add sinon update memeber  
//     console.log(this.form.value)  // pour afficher dans la console
//     this.Ms.AddMember(this.form.value).subscribe( () => {this.router.navigate([''])} )
//   }
// }


import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Route, Router } from '@angular/router';
import { MemberService } from 'src/Services/member.service';

@Component({
  selector: 'app-member-form',
  templateUrl: './member-form.component.html',
  styleUrls: ['./member-form.component.css']
})
export class MemberFormComponent implements OnInit{
  constructor(private Ms:MemberService, private router:Router,private activatedRoute:ActivatedRoute){}
// declaaration de form
form!:FormGroup
idcourant!:string
//initialiser form
ngOnInit(){
  //-chercher id dans la route active 
 this.idcourant= this.activatedRoute.snapshot.params['id']
 if (this.idcourant){
 this.Ms.getMemberbyID(this.idcourant).subscribe((m)=>{
   this.form=new FormGroup({
    cin: new FormControl(m.cin,Validators.required ),
    name:new FormControl(m.name,Validators.required),
    type:new FormControl(m.type,Validators.required),

    createdDate:new FormControl(m.createdDate,Validators.required),

    

  

  })
 })

}
else{

}
  //-if id existe =>je suis edit 
  //sinn je suis dans la create 
 
  this.form=new FormGroup({
    cin: new FormControl(null,Validators.required ),
    name:new FormControl(null,Validators.required),
    type:new FormControl(null,Validators.required),

    createdDate:new FormControl(null,Validators.required),

    

  

  })
}
//sub()//recuperer les donnes 
sub() {
  console.log(this.form.value);

  if (this.idcourant) {
    this.Ms.updateMember(this.idcourant, this.form.value)
      .subscribe(() => {
        this.router.navigate(['']);
      });
  } else {
    this.Ms.AddMember(this.form.value)
      .subscribe(() => {
        this.router.navigate(['']);
      });
  }
}
}