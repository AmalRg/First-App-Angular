import { Component, OnInit } from '@angular/core';
import { EventService } from 'src/Services/event.service';
import { MemberService } from 'src/Services/member.service';
import { ChartDataset, ChartOptions } from 'chart.js';
import { map } from 'rxjs';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  // Statistiques simples
  NbMembers: number = 0;
  NbEvents: number = 0;
  NbTools: number = 0;
  NbArticles: number = 0;

  // Variables pour le calcul
  NbStudent: number = 0;
  Nbteacher: number = 0;

  // Configuration Chart Doughnut (Statique)
  chartDataDonut: ChartDataset[] = [
    {
      data: [12, 19, 3, 5], // Données statiques
      backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0'],
      hoverOffset: 4,
      label: 'Répartition Outils'
    }
  ];

chartLabelsDonut: string[] = ['Logiciels', 'Matériel', 'Livres', 'Licences'];

  // Configuration Chart PIE
  chartDataPie: ChartDataset[] = [
    {
      data: [], // Sera rempli dynamiquement
      backgroundColor: ['#3f51b5', '#ff4081'], // Couleurs Student vs Teacher
      label: 'Répartition'
    }
  ];
  chartLabelsPie: string[] = ['Student', 'Teacher'];

  // Configuration Chart LINE // declaration des variables de dataline ete labelsline avant le constructeur
  chartDataLine: ChartDataset[] = [
    {
      data: [],
      label: 'Inscriptions mensuelles',
      borderColor: '#3f51b5',
      tension: 0.3, // Courbe arrondie
      fill: true,
      backgroundColor: 'rgba(63, 81, 181, 0.1)'
    }
  ];
  chartLabelsLine: String[] = [];

  // Options globales des graphiques
  chartOptions: ChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
      }
    }
  };

  constructor(private Ms: MemberService, private Es: EventService) { }

  ngOnInit(): void {
    // 1. Récupération des membres et calcul de la répartition
    this.Ms.GetAllMembers().subscribe((response) => {
      this.NbMembers = response.length;
      this.NbStudent = 0;
      this.Nbteacher = 0;

      for (let i = 0; i < this.NbMembers; i++) {
        if (response[i].type === 'student') {
          this.NbStudent++;
        } else {
          this.Nbteacher++;
        }
      }

      this.chartDataPie = [
        {
          ...this.chartDataPie[0], // ... pour extraction
          data: [this.NbStudent, this.Nbteacher] // On injecte les nouvelles valeurs
        }
      ];

      // line
      const names = response.map(e => e.name)  // pas de new set car le nom est trouvé une seule fois pas comme lieu
      const count = response.map(e => e.tab_event.length)

      this.chartLabelsLine = names;
      this.chartDataLine = [
        {
          data: count
        }
      ];
    });

    // 2. Récupération des événements
    this.Es.getAllEvents().subscribe((response) => {
      this.NbEvents = response.length;
      const MapLieu = new Map<string, number>();

      // map : cle valeur , cle = lieu / valeur = count
      response.forEach(event => {
        const lieu = event.lieu;
        if (MapLieu.has(lieu)) {
          MapLieu.set(lieu, MapLieu.get(lieu)! + 1);
        } else {
          MapLieu.set(lieu, 1);
        }
      });

      // Mise à jour des données du graphique Doughnut
      this.chartDataDonut[0].data = Array.from(MapLieu.values());
      this.chartLabelsDonut = Array.from(MapLieu.keys());

    });
  }
}
