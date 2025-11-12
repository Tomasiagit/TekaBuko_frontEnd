<template>
  <v-container fluid class="py-6">
    <v-row>
      <!-- Total Visitors -->
      <v-col cols="12" sm="6" md="3">
        <v-card elevation="8" class="pa-4 text-center">
          <v-icon size="40" color="primary">mdi-account-group</v-icon>
          <h3 class="mt-2 text-h6">Total Visitors</h3>
          <h2 class="text-h5 font-weight-bold">{{ stats.visitors }}</h2>
        </v-card>
      </v-col>

      <!-- Books Published -->
      <v-col cols="12" sm="6" md="3">
        <v-card elevation="8" class="pa-4 text-center">
          <v-icon size="40" color="success">mdi-book-open-page-variant</v-icon>
          <h3 class="mt-2 text-h6">Books Published</h3>
          <h2 class="text-h5 font-weight-bold">{{ stats.booksPublished }}</h2>
        </v-card>
      </v-col>

      <!-- Orders -->
      <v-col cols="12" sm="6" md="3">
        <v-card elevation="8" class="pa-4 text-center">
          <v-icon size="40" color="warning">mdi-cart</v-icon>
          <h3 class="mt-2 text-h6">Orders</h3>
          <h2 class="text-h5 font-weight-bold">{{ stats.orders }}</h2>
        </v-card>
      </v-col>

      <!-- Books In Stock -->
      <v-col cols="12" sm="6" md="3">
        <v-card elevation="8" class="pa-4 text-center">
          <v-icon size="40" color="info">mdi-package-variant</v-icon>
          <h3 class="mt-2 text-h6">Books In Stock</h3>
          <h2 class="text-h5 font-weight-bold">{{ stats.inStock }}</h2>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
export default {
  name: "DashboardStats",
  data() {
    return {
      stats: {
        visitors: 1204,
        booksPublished: 86,
        orders: 342,
        inStock: 589,
      },
    };
  },
};
</script>

<style scoped>
.v-card {
  border-radius: 16px;
  transition: transform 0.2s, box-shadow 0.2s;
}
.v-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.15);
}
</style>
