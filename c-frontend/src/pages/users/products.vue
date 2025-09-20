<template>
    <v-container fluid class="pa-6">
      <v-card elevation="4" rounded="lg" class="pa-4" color="#121212">
        <!-- Toolbar/Header -->
        <v-toolbar flat color="transparent">
          <v-toolbar-title class="text-h5 text-white font-weight-bold">
            🛍️ Product Dashboard
          </v-toolbar-title>
          <v-spacer />
          <v-btn 
            color="deep-purple-accent-4" 
            prepend-icon="mdi-plus" 
            variant="flat" 
            dark
            class="mr-2"
            @click="openAddProductModal"
          >
            Add Product
          </v-btn>
          <v-btn 
            color="orange-accent-4" 
            prepend-icon="mdi-cog" 
            variant="flat" 
            dark
            @click="goToSettings"
          >
            Settings
          </v-btn>
        </v-toolbar>
  
        <v-divider class="my-4"></v-divider>
  
        <!-- Data Table -->
        <v-data-table
          :headers="headers"
          :items="products"
          :items-per-page="5"
          class="rounded-lg elevation-2"
          density="comfortable"
        >
          <!-- CATEGORY Chip -->
          <template #[`item.category`]="{ item }">
            <v-chip
              color="indigo-accent-2"
              class="text-uppercase"
              size="small"
              label
              variant="flat"
            >
              {{ item.category }}
            </v-chip>
          </template>
  
          <!-- IS_ACTIVE Badge -->
          <template #[`item.is_active`]="{ item }">
            <v-chip
              :color="item.is_active ? 'light-green-accent-4' : 'red-accent-3'"
              size="small"
              label
              variant="flat"
            >
              {{ item.is_active ? '✔ Active' : '✖ Inactive' }}
            </v-chip>
          </template>
  
          <!-- PRICE with style -->
          <template #[`item.price`]="{ item }">
            <span class="font-weight-bold text-teal-lighten-2">
              ₱{{ item.price.toLocaleString() }}
            </span>
          </template>
  
          <!-- CREATED / UPDATED DATES -->
          <template #[`item.created_at`]="{ item }">
            <span class="text-blue-lighten-3">{{ formatDate(item.created_at) }}</span>
          </template>
          <template #[`item.updated_at`]="{ item }">
            <span class="text-orange-lighten-3">{{ formatDate(item.updated_at) }}</span>
          </template>
          
          <!-- Actions Column -->
          <template #[`item.actions`]="{ item }">
            <div class="d-flex gap-1">
              <v-btn
                icon
                size="small"
                color="primary"
                variant="text"
                @click="editProduct(item)"
                title="Edit Product"
              >
                <v-icon>mdi-pencil</v-icon>
              </v-btn>
              <v-btn
                icon
                size="small"
                color="error"
                variant="text"
                @click="deleteProduct(item)"
                title="Delete Product"
              >
                <v-icon>mdi-delete</v-icon>
              </v-btn>
            </div>
          </template>
        </v-data-table>
      </v-card>
      
      <!-- Add Product Modal -->
      <NewProductModal 
        :dialog="showAddProductModal"
        @update:dialog="showAddProductModal = $event"
        @product-added="handleProductAdded"
      />
      
      <!-- Edit Product Modal -->
      <EditProductModal 
        :dialog="showEditProductModal"
        :product="selectedProduct"
        @update:dialog="showEditProductModal = $event"
        @product-updated="handleProductUpdated"
      />
      
      <!-- Delete Confirmation Dialog -->
      <v-dialog v-model="showDeleteDialog" max-width="400px">
        <v-card color="#1e1e1e" dark>
          <v-card-title class="text-h6 text-white">
            <v-icon class="mr-2" color="error">mdi-alert-circle</v-icon>
            Confirm Delete
          </v-card-title>
          <v-card-text class="text-white">
            Are you sure you want to delete "<strong>{{ selectedProduct?.name }}</strong>"?
            This action cannot be undone.
          </v-card-text>
          <v-card-actions class="pa-4">
            <v-spacer></v-spacer>
            <v-btn color="grey-darken-1" variant="text" @click="showDeleteDialog = false">
              Cancel
            </v-btn>
            <v-btn color="error" variant="flat" @click="confirmDelete" :loading="deleteLoading">
              <v-icon class="mr-2">mdi-delete</v-icon>
              Delete
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </v-container>
  </template>
  
  <script setup>
  import { ref, onMounted, inject } from 'vue';
  import { useRouter } from 'vue-router';
  import NewProductModal from '@/components/NewProductModal.vue';
  import EditProductModal from '@/components/EditProductModal.vue';
  
  const router = useRouter();
  const $axios = inject('$axios');
  
  const showAddProductModal = ref(false);
  const showEditProductModal = ref(false);
  const showDeleteDialog = ref(false);
  const selectedProduct = ref(null);
  const deleteLoading = ref(false);
  
  const goToSettings = () => {
    router.push('/users/settings');
  };
  
  const openAddProductModal = () => {
    showAddProductModal.value = true;
  };
  
  const editProduct = (product) => {
    selectedProduct.value = { ...product };
    showEditProductModal.value = true;
  };
  
  const deleteProduct = (product) => {
    selectedProduct.value = product;
    showDeleteDialog.value = true;
  };
  
  const headers = [
    { title: 'Name', key: 'name', sortable: true },
    { title: 'Description', key: 'description', sortable: false },
    { title: 'Price', key: 'price', sortable: true },
    { title: 'Quantity', key: 'quantity', sortable: true },
    { title: 'Category', key: 'category', sortable: true },
    { title: 'SKU', key: 'sku', sortable: true },
    { title: 'Status', key: 'is_active', sortable: true },
    { title: 'Created At', key: 'created_at', sortable: true },
    { title: 'Updated At', key: 'updated_at', sortable: true },
    { title: 'Actions', key: 'actions', sortable: false, width: '120px' },
  ];
  
  const products = ref([]);
  
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  // API Functions
  const fetchProducts = async () => {
    try {
      const response = await $axios.get('/products');
      products.value = response.data.data;
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  };

  const handleProductAdded = async (newProduct) => {
    try {
      const response = await $axios.post('/products', newProduct);
      products.value.unshift(response.data.data);
    } catch (error) {
      console.error('Error adding product:', error);
      alert('Error adding product. Please try again.');
    }
  };

  const handleProductUpdated = async (updatedProduct) => {
    try {
      const response = await $axios.put(`/products/${updatedProduct.id}`, updatedProduct);
      const index = products.value.findIndex(p => p.id === updatedProduct.id);
      if (index !== -1) {
        products.value[index] = response.data.data;
      }
    } catch (error) {
      console.error('Error updating product:', error);
      alert('Error updating product. Please try again.');
    }
  };

  const confirmDelete = async () => {
    deleteLoading.value = true;
    
    try {
      await $axios.delete(`/products/${selectedProduct.value.id}`);
      const index = products.value.findIndex(p => p.id === selectedProduct.value.id);
      if (index !== -1) {
        products.value.splice(index, 1);
      }
      
      showDeleteDialog.value = false;
      selectedProduct.value = null;
      
      alert('Product deleted successfully!');
      
    } catch (error) {
      console.error('Error deleting product:', error);
      alert('Error deleting product. Please try again.');
    } finally {
      deleteLoading.value = false;
    }
  };

  // Load products on component mount
  onMounted(() => {
    fetchProducts();
  });
  </script>
  
  <style scoped>
  .v-data-table {
    background-color: #1c1c1c;
    color: #ffffff;
  }
  
  .v-data-table th {
    background-color: #272727 !important;
    color: #ffffff !important;
    font-weight: bold;
  }
  
  .v-data-table td {
    color: #e0e0e0;
  }
  
  .v-data-table tbody tr:nth-child(odd) {
    background-color: #222;
  }
  .v-data-table tbody tr:nth-child(even) {
    background-color: #2a2a2a;
  }
  
  .v-toolbar-title {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  </style>
  