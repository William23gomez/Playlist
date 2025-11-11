import { Component, signal, Renderer2 } from '@angular/core';
import { Song, Playlistltem } from './shared/models';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class App {
 
  songs: Song[] = [
    { id: 1, title: "Se Supone", artist: "Blees", duration: "2:44" },
    { id: 2, title: "Fuego Lento", artist: "Niko Banz", duration: "3:02" },
    { id: 3, title: "Bella y Mala", artist: "Lía Mendez", duration: "2:51" },
    { id: 4, title: "No Me Llama", artist: "Kezzy", duration: "3:10" },
    { id: 5, title: "Sin Control", artist: "Roko", duration: "2:57" },
    { id: 6, title: "Otra Noche Más", artist: "Jay Luar", duration: "3:15" },
    { id: 7, title: "Tócame", artist: "Dari King", duration: "2:36" },
    { id: 8, title: "En Secreto", artist: "Valen C", duration: "2:59" },
    { id: 9, title: "Bajo la Luna", artist: "El Yako", duration: "3:04" },
    { id: 10, title: "Pa’ Que Vuelvas", artist: "Sofía D", duration: "3:11" },
    { id: 11, title: "Desnúdate", artist: "Rami Flow", duration: "2:45" },
    { id: 12, title: "Rompe el Party", artist: "Tiko", duration: "3:00" },
    { id: 13, title: "Contigo Nada", artist: "Lara Vee", duration: "2:52" },
    { id: 14, title: "Muevelo", artist: "D-Ran", duration: "2:41" },
    { id: 15, title: "Mi Perra es", artist: "LEANDRO,WestCol", duration: "4:05" },
    { id: 16, title: "Luz Apagá", artist: "Yandelito", duration: "2:38" },
    { id: 17, title: "Perreo Salvaje", artist: "K-Lion", duration: "3:19" },
    { id: 18, title: "Loca por Ti", artist: "Nathi V", duration: "2:54" },
    { id: 19, title: "No Te Olvido", artist: "Zayr", duration: "3:06" },
    { id: 20, title: "Báilame Así", artist: "Leo Santana", duration: "2:48" },
    { id: 21, title: "Dime Qué Haces", artist: "Cami Rose", duration: "2:56" },
    { id: 22, title: "Tarde de Playa", artist: "Raf B", duration: "3:03" },
    { id: 23, title: "Mala Intención", artist: "Keyra", duration: "2:43" },
    { id: 24, title: "Pegaito", artist: "Ruxel", duration: "3:12" },
    { id: 25, title: "Ven y Bésame", artist: "Lian", duration: "2:47" },
    { id: 26, title: "Sola en la Disco", artist: "Dana Luv", duration: "3:09" },
    { id: 27, title: "Corazón Roto", artist: "Mauro B.", duration: "3:01" },
    { id: 28, title: "Quédate", artist: "Elián Cruz", duration: "2:58" },
    { id: 29, title: "Tu Movimiento", artist: "Drez", duration: "3:05" },
    { id: 30, title: "Borracha de Amor", artist: "Nina Flow", duration: "2:50" }
  ]


  playList: Playlistltem[] = [];

  darkMode = false;

  constructor(private renderer: Renderer2) {}

  toggleTheme() {
    this.darkMode = !this.darkMode;

    if (this.darkMode) {
      this.renderer.addClass(document.body, 'dark-mode');
      console.log('🌙 Modo oscuro activado');
    } else {
      this.renderer.removeClass(document.body, 'dark-mode');
      console.log('☀️ Modo claro activado');
    }
  }

  addSong(song: Song) {
    const newId = this.playList.length > 0
      ? Math.max(...this.playList.map(s => s.id)) + 1
      : 1;

    const newItem = {
      ...song,
      id: newId,
      position: this.playList.length + 1
    };

    this.playList.push(newItem);
    this.sortList();
  }

  onMove(event: { id: number; direction: 'up' | 'down' }) {
    const current = this.playList.find(s => s.id === event.id);
    if (!current) return;

    if (event.direction === 'up' && current.position > 1) {
      const above = this.playList.find(s => s.position === current.position - 1);
      if (above) {
        above.position++;
        current.position--;
      }
    } else if (event.direction === 'down' && current.position < this.playList.length) {
      const below = this.playList.find(s => s.position === current.position + 1);
      if (below) {
        below.position--;
        current.position++;
      }
    }

    this.sortList();
  }


  remove(id: number) {
    this.playList = this.playList.filter(s => s.id !== id);
  }

  clear() {
    this.playList = [];
  }

  private sortList() {
    this.playList.sort((a, b) => a.position - b.position);
  }


}