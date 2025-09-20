<template>
  <v-dialog :model-value="dialog" @update:model-value="$emit('update:dialog', $event)" max-width="600px">
    <v-card color="#1e1e1e" dark>
      <v-card-title class="text-h5 text-white font-weight-bold">
        <v-icon class="mr-2">mdi-plus-circle</v-icon>
        Add New Product
      </v-card-title>
      
      <v-card-text>
        <v-form ref="form" v-model="valid">
          <v-row>
            <v-col cols="12" md="6">
              <v-text-field
                v-model="newProduct.name"
                label="Product Name"
                variant="outlined"
                :rules="[rules.required]"
                required
                color="primary"
              ></v-text-field>
            </v-col>
            
            <v-col cols="12" md="6">
              <v-text-field
                v-model="newProduct.sku"
                label="SKU"
                variant="outlined"
                :rules="[rules.required]"
                required
                color="primary"
              ></v-text-field>
            </v-col>
            
            <v-col cols="12">
              <v-textarea
                v-model="newProduct.description"
                label="Description"
                variant="outlined"
                :rules="[rules.required]"
                required
                color="primary"
                rows="3"
              ></v-textarea>
            </v-col>
            
            <v-col cols="12" md="6">
              <v-text-field
                v-model.number="newProduct.price"
                label="Price (₱)"
                variant="outlined"
                type="number"
                :rules="[rules.required, rules.price]"
                required
                color="primary"
                prepend-inner-icon="mdi-currency-php"
              ></v-text-field>
            </v-col>
            
            <v-col cols="12" md="6">
              <v-text-field
                v-model.number="newProduct.quantity"
                label="Quantity"
                variant="outlined"
                type="number"
                :rules="[rules.required, rules.quantity]"
                required
                color="primary"
                prepend-inner-icon="mdi-package-variant"
              ></v-text-field>
            </v-col>
            
            <v-col cols="12" md="6">
              <v-select
                v-model="newProduct.category"
                label="Category"
                variant="outlined"
                :items="categories"
                :rules="[rules.required]"
                required
                color="primary"
                prepend-inner-icon="mdi-tag"
              ></v-select>
            </v-col>
            
            <v-col cols="12" md="6">
              <v-switch
                v-model="newProduct.is_active"
                label="Active Status"
                color="success"
                hide-details
                class="mt-4"
              ></v-switch>
            </v-col>
          </v-row>
        </v-form>
      </v-card-text>
      
      <v-card-actions class="pa-6">
        <v-spacer></v-spacer>
        <v-btn 
          color="grey-darken-1" 
          variant="text" 
          @click="closeModal"
        >
          Cancel
        </v-btn>
        <v-btn 
          color="success" 
          variant="flat"
          :loading="loading"
          :disabled="!valid"
          @click="addProduct"
        >
          <v-icon class="mr-2">mdi-content-save</v-icon>
          Add Product
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script setup>
import { ref, reactive } from 'vue';

const props = defineProps({
  dialog: {
    type: Boolean,
    default: false
  }
});

const emit = defineEmits(['update:dialog', 'product-added']);

const form = ref(null);
const valid = ref(false);
const loading = ref(false);

const categories = ['Hoodie', 'Shirt', 'Pants', 'Shoes', 'Accessories', 'Other'];

const newProduct = reactive({
  name: '',
  description: '',
  price: null,
  quantity: null,
  category: '',
  sku: '',
  is_active: true
});

const rules = {
  required: v => !!v || 'This field is required',
  price: v => v > 0 || 'Price must be greater than 0',
  quantity: v => v >= 0 || 'Quantity must be 0 or greater'
};

const closeModal = () => {
  emit('update:dialog', false);
  resetForm();
};

const resetForm = () => {
  newProduct.name = '';
  newProduct.description = '';
  newProduct.price = null;
  newProduct.quantity = null;
  newProduct.category = '';
  newProduct.sku = '';
  newProduct.is_active = true;
  
  if (form.value) {
    form.value.reset();
  }
};

const addProduct = async () => {
  if (!form.value.validate()) return;
  
  loading.value = true;
  
  try {
    // Emit the new product to parent (parent will handle API call)
    emit('product-added', newProduct);
    
    // Close modal and reset form
    closeModal();
    
  } catch (error) {
    console.error('Error adding product:', error);
    alert('Error adding product. Please try again.');
  } finally {
    loading.value = false;
  }
};
</script>

<style scoped>
.v-card {
  border: 1px solid #333;
}

.v-text-field, .v-textarea, .v-select {
  margin-bottom: 8px;
}
</style>
