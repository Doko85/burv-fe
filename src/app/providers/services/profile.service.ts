import { Injectable } from '@angular/core';
import { UserProfile } from 'app/models/interfaces/user-profile';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProfileService {
  user$ = new BehaviorSubject<UserProfile | null>({
    FiscalNumber: "RSSMRA85M01H501Z",
    Name: "Mario",
    Surname: "Rossi",
    Email: "mario.rossi@example.com",
    Role: {
      Code: "New_Amministratore",
      Description: "Amministratore",
      Functionalities: [
          "Menu_Home",
          "Menu_Inserzioni",
          "Menu_Inserzioni_Atto_Nuovo",
          "Menu_Inserzioni_Atto_Gestione",
          "Menu_Bollettino",
          "Menu_Bollettino_Composizione",
          "Menu_Bollettino_Gestione"
      ],
      DefaultPage: "/dashboard"
    }, // Supponendo che UserRole sia un enum con valori come "Admin", "User", ecc.
    Matricola: 123456 // Campo opzionale
  });
  
  untoggleProfile(){
    this.user$.next(null);
  }

  toogleProfile(profile: UserProfile){
    this.user$.next(profile);
  }

  userHasFunctionality(funcCode: string): boolean{
    const userProfile = this.user$.getValue();
    let result = false;
    if(userProfile && userProfile.Role){
      userProfile.Role.Functionalities.forEach(functionality => {
        if(functionality === funcCode){
          result = true;
          return;
        }
      })
    }
    return result;
  }
}
