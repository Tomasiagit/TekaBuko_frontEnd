<template>
  <v-card elevation="10" class="pa-4">
    <v-card-title class="text-h6">📈 Relação entre Preço e Vendas</v-card-title>
    <v-card-text>
      <canvas ref="scatterCanvas"></canvas>
    </v-card-text>
  </v-card>
</template>

<script>
import { Chart, PointElement, LinearScale, Title, Tooltip, Legend, ScatterController } from "chart.js";

Chart.register(PointElement, LinearScale, Title, Tooltip, Legend, ScatterController);

export default {
  name: "ScatterChart",
  mounted() {
    const ctx = this.$refs.scatterCanvas.getContext("2d");
    new Chart(ctx, {
      type: "scatter",
      data: {
        datasets: [
          {
            label: "Vendas vs Preço",
            data: [
              { x: 10, y: 20 },
              { x: 15, y: 10 },
              { x: 20, y: 25 },
              { x: 25, y: 30 },
              { x: 30, y: 28 },
            ],
            backgroundColor: "rgba(255, 99, 132, 0.7)",
          },
        ],
      },
      options: {
        responsive: true,
        plugins: {
          legend: {
            position: "top",
          },
          tooltip: {
            callbacks: {
              label: function (context) {
                return `Preço: ${context.raw.x}, Vendas: ${context.raw.y}`;
              },
            },
          },
        },
        scales: {
          x: {
            title: {
              display: true,
              text: "Preço (MT)",
            },
          },
          y: {
            title: {
              display: true,
              text: "Vendas",
            },
          },
        },
      },
    });
  },
};
</script>
