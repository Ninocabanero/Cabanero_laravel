<template>
  <v-container fluid class="pa-6">
    <v-card elevation="4" rounded="lg" class="pa-4" color="#121212">
      <!-- Header with Back Button -->
      <v-toolbar flat color="transparent">
        <v-btn 
          icon 
          color="white" 
          @click="goBack"
          class="mr-3"
        >
          <v-icon>mdi-arrow-left</v-icon>
        </v-btn>
        <v-toolbar-title class="text-h5 text-white font-weight-bold">
          ⚙️ Settings
        </v-toolbar-title>
        <v-spacer />
      </v-toolbar>

      <v-divider class="my-4"></v-divider>

      <!-- Settings Content -->
      <v-row>
        <v-col cols="12" md="6">
          <!-- General Settings -->
          <v-card class="mb-4" color="#1e1e1e" dark>
            <v-card-title class="text-h6 text-blue-lighten-2">
              <v-icon class="mr-2">mdi-cog</v-icon>
              General Settings
            </v-card-title>
            <v-card-text>
              <v-list color="transparent" dark>
                <v-list-item>
                  <template v-slot:prepend>
                    <v-icon color="green">mdi-bell</v-icon>
                  </template>
                  <v-list-item-title>Notifications</v-list-item-title>
                  <template v-slot:append>
                    <v-switch v-model="settings.notifications" color="green"></v-switch>
                  </template>
                </v-list-item>
                
                <v-list-item>
                  <template v-slot:prepend>
                    <v-icon color="blue">mdi-theme-light-dark</v-icon>
                  </template>
                  <v-list-item-title>Dark Mode</v-list-item-title>
                  <template v-slot:append>
                    <v-switch v-model="settings.darkMode" color="blue"></v-switch>
                  </template>
                </v-list-item>
                
                <v-list-item>
                  <template v-slot:prepend>
                    <v-icon color="orange">mdi-language</v-icon>
                  </template>
                  <v-list-item-title>Language</v-list-item-title>
                  <template v-slot:append>
                    <v-select
                      v-model="settings.language"
                      :items="['English', 'Spanish', 'French']"
                      variant="outlined"
                      density="compact"
                      hide-details
                      class="ml-2"
                      style="max-width: 120px;"
                    ></v-select>
                  </template>
                </v-list-item>
              </v-list>
            </v-card-text>
          </v-card>
        </v-col>

        <v-col cols="12" md="6">
          <!-- Account Settings -->
          <v-card class="mb-4" color="#1e1e1e" dark>
            <v-card-title class="text-h6 text-purple-lighten-2">
              <v-icon class="mr-2">mdi-account</v-icon>
              Account Settings
            </v-card-title>
            <v-card-text>
              <v-list color="transparent" dark>
                <v-list-item>
                  <template v-slot:prepend>
                    <v-icon color="red">mdi-email</v-icon>
                  </template>
                  <v-list-item-title>Email</v-list-item-title>
                  <template v-slot:append>
                    <v-text-field
                      v-model="settings.email"
                      variant="outlined"
                      density="compact"
                      hide-details
                      class="ml-2"
                      style="max-width: 200px;"
                    ></v-text-field>
                  </template>
                </v-list-item>
                
                <v-list-item>
                  <template v-slot:prepend>
                    <v-icon color="yellow">mdi-phone</v-icon>
                  </template>
                  <v-list-item-title>Phone</v-list-item-title>
                  <template v-slot:append>
                    <v-text-field
                      v-model="settings.phone"
                      variant="outlined"
                      density="compact"
                      hide-details
                      class="ml-2"
                      style="max-width: 150px;"
                    ></v-text-field>
                  </template>
                </v-list-item>
                
                <v-list-item>
                  <template v-slot:prepend>
                    <v-icon color="teal">mdi-map-marker</v-icon>
                  </template>
                  <v-list-item-title>Location</v-list-item-title>
                  <template v-slot:append>
                    <v-text-field
                      v-model="settings.location"
                      variant="outlined"
                      density="compact"
                      hide-details
                      class="ml-2"
                      style="max-width: 150px;"
                    ></v-text-field>
                  </template>
                </v-list-item>
              </v-list>
            </v-card-text>
          </v-card>
        </v-col>
      </v-row>

      <!-- Save Button -->
      <v-row>
        <v-col cols="12" class="text-center">
          <v-btn 
            color="success" 
            size="large" 
            prepend-icon="mdi-content-save"
            @click="saveSettings"
            class="px-8"
          >
            Save Settings
          </v-btn>
        </v-col>
      </v-row>
    </v-card>
  </v-container>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();

const settings = ref({
  notifications: true,
  darkMode: true,
  language: 'English',
  email: 'user@example.com',
  phone: '+1 234 567 8900',
  location: 'New York, NY'
});

const goBack = () => {
  router.push('/users/products');
};

const saveSettings = () => {
  // Here you would typically save to backend
  console.log('Settings saved:', settings.value);
  // Show success message
  alert('Settings saved successfully!');
};
</script>

<style scoped>
.v-card {
  border: 1px solid #333;
}

.v-list-item {
  border-bottom: 1px solid #333;
}

.v-list-item:last-child {
  border-bottom: none;
}
</style>
