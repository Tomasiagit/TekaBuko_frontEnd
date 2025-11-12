<template>
  <v-card elevation="10" class="pa-4">
    <v-card-title class="text-h6">📊 Livros Publicados por Mês</v-card-title>
    <v-card-text>
      <canvas ref="barCanvas"></canvas>
    </v-card-text>
  </v-card>
</template>

<script>
import { Chart, BarController, BarElement, CategoryScale, LinearScale, Tooltip, Legend } from "chart.js";

Chart.register(BarController, BarElement, CategoryScale, LinearScale, Tooltip, Legend);

export default {
  name: "BarChart",
  mounted() {
    const ctx = this.$refs.barCanvas.getContext("2d");
    new Chart(ctx, {
      type: "bar",
      data: {
        labels: ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul"],
        datasets: [
          {
            label: "Livros Publicados",
            data: [12, 19, 8, 17, 14, 23, 10],
            backgroundColor: "rgba(54, 162, 235, 0.7)",
            borderColor: "rgba(54, 162, 235, 1)",
            borderWidth: 1,
            borderRadius: 6,
          },
        ],
      },
      options: {
        responsive: true,
        plugins: {
          legend: {
            display: true,
            position: "top",
          },
        },
        scales: {
          y: {
            beginAtZero: true,
          },
        },
      },
    });
  },
};
</script>
