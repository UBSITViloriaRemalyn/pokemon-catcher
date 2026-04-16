import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class PokemonService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000/api/pokemon';

  pokemonList = signal<any[]>([]);
  fetchPokemon(){
    this.http.get<any[]>(this.apiUrl).subscribe(data => this.pokemonList.set(data));
  }
  //post request for saving data
  savePokemon(data: any){
    return this.http.post(this.apiUrl, data);
  }

  deletePokemon(id: string){
    return this.http.delete(`${this.apiUrl}/${id}`).subscribe(() => this.pokemonList.update(list => list.filter(p => p._id !== id)));

  }

  updatePokemon(id: string, data: any){
    return this.http.put(`${this.apiUrl}/$/${id}`, data);
  }
}
