import { Evt } from "./Event";

export interface Member     // export pour etre visible a l'utilisateur
{
    id: String,
    cin: String,
    name: String,
    type: String,
    createdDate: String,
    tab_event: Evt[]
}