
<template>
  <v-footer color="drawer" dark class="py-6">
    <v-container class="px-8 px-md-12">
      <v-row>
        <!-- 1️⃣ Logo & Description -->
        <v-col cols="12" md="4" class="text-start pl-12">
          <div class="d-flex flex-column align-md-center align-center">
            
            <v-img :src="logo" alt="Teka Buko Logo" width="160" height="60" contain />

          
            <div class="text-caption opacity-80 text-h4 mt-2">
              Sua Livraria digital.
            </div>
          </div>
        </v-col>

        <!-- 2️⃣ Location -->
        <v-col cols="12" md="4" class="text-center">
          <div class="text-h6 mb-2 font-weight-bold">Localização</div>
          <div class="text-caption">
            📍 Av. 25 de Setembro, Nº 1234<br />
            Maputo, Moçambique
          </div>
        </v-col>

        <!-- 3️⃣ Contacts -->
        <v-col cols="12" md="4" class="text-md-end text-center">
          <div class="text-h6 mb-2 font-weight-bold">Contactos</div>
          <div class="text-caption">📞 +258 84 123 4567</div>
          <div class="text-caption">✉️ suporte@tekabuko.co.mz</div>

          <div class="d-flex justify-center justify-md-end ga-2 mt-2">
            <v-btn icon="mdi-facebook" variant="text" color="secondary"></v-btn>
            <v-btn icon="mdi-twitter" variant="text" color="secondary"></v-btn>
            <v-btn icon="mdi-instagram" variant="text" color="secondary"></v-btn>
          </div>
        </v-col>
      </v-row>

      <v-divider class="my-4"></v-divider>

      <div class="text-caption text-center opacity-70">
        © {{ new Date().getFullYear() }} — <strong>Teka Buko</strong>. Todos os direitos reservados.
      </div>
    </v-container>
  </v-footer>
</template>



<script setup>
import logo from '@/assets/icons/logo.png'
  // const icons = [
  //   'mdi-facebook',
  //   'mdi-twitter',
  //   'mdi-linkedin',
  //   'mdi-instagram',
  // ]
</script>